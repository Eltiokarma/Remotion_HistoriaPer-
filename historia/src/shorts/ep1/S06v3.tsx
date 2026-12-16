import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { clamp, estiraCon, impacto, mix, por, tramo } from '../../direction/anim';
import { compartido, delVideo } from '../../estilo/recursos';
import formasJson from '../../../videos/shorts/ep1/S06/v3/formas.json';
import { Banda } from '../tinta/Banda';
import { Flecha } from '../tinta/Flecha';
import { puntosCurva } from '../tinta/Flechas';
import { FichaFoja, Folio, FolioSiguiente, Papel, Riel, Rubrica } from '../tinta/Foja';
import { GotaTinta, SelloTinta, Volutas } from '../tinta/Materia';
import { TINTA } from '../tinta/paleta';
import { Etiqueta, Figura, Lamina } from '../tinta/Pegados';
import { Rotulo } from '../tinta/Rotulo';
import { SubtitulosFoja } from '../tinta/SubtitulosFoja';
import { kf, vive } from '../tinta/tiempos';
import type { FojaData } from '../tinta/tipos';
import { Tachon } from '../tinta/Trazos';
import { aPantalla, camaraEn, type Encuadre, type Movimiento, type Pt } from '../tinta/mundo/camara';
import { Caudal } from '../tinta/mundo/Caudal';
import { afilar, Contorno, forma, type FormasJson, mezcla, Poros, RayasCerro } from '../tinta/mundo/Formas';
import { HornoCorte } from '../tinta/mundo/HornoCorte';
import { LibroRey } from '../tinta/mundo/LibroRey';
import { Molienda, type MoliendaJson } from '../tinta/mundo/Molienda';
import { Lienzo, Mundo, useTrazo } from '../tinta/mundo/Mundo';
import { Almacen, Caseta, Disco, Fardo, Pano, SelloVacio } from '../tinta/mundo/Objetos';
import { PalabraClave } from '../tinta/mundo/PalabraClave';

/**
 * S6 v3 · «De la piña al fraude» (shorts del Ep. 1, folio 6). Guion: `videos/shorts/ep1/guiones/v3/S06.md` (arbitraje
 * `mesa/muestra2_arbitraje.md`). Datos: `videos/shorts/ep1/S06/v3/s06_v3.json` (de `scripts/shorts_foja_tramos.py`); formas:
 * `formas.json` (de `scripts/shorts_formas.py`).
 *
 * Capas, de abajo arriba: la foja (papel, riel, folio), el MUNDO de 1840 × 1480 bajo una cámara virtual recortado a la banda
 * y 500–1260 (dos carriles: el oficial abajo, con renglones; el desvío arriba, papel liso), las láminas pegadas y los rótulos
 * (de pantalla: solo entran con la cámara quieta), el libro del rey (fijo), la palabra clave y los subtítulos.
 */

const FJ = formasJson as unknown as FormasJson & { molienda: MoliendaJson };
const V = '005-la-plata-y-el-mercurio';
const IMG = {
  pina: compartido('imagenes/expediente/escenarios/mineria/pina-esponjosa.png'),
  barra: compartido('imagenes/expediente/escenarios/mineria/barra-marcada.png'),
  horno: delVideo(V, 'imagenes/higgsfield/locaciones/originales/horno-desazogar.png'),
  noche: delVideo(V, 'imagenes/higgsfield/locaciones/originales/refinacion-noche.png'),
  recua: Array.from({ length: 12 }, (_, i) => compartido(`imagenes/expediente/figuras/v7/recua-plata-pina/recua-plata-pina-${String(i + 1).padStart(2, '0')}.png`)),
};
/** PNG: tamaño del archivo y caja del alfa (medidos), para que el grabado y su contorno coincidan al cruzarse. */
const PNG = { pina: { w: 396, h: 433, aw: 378, ah: 414 }, barra: { w: 699, h: 706, aw: 682, ah: 689 }, recua: { w: 663, h: 559 } };

const MUNDO = { w: 1840, h: 1480 };
const ENC: Record<string, Encuadre> = {
  A: { cx: 540, cy: 390, s: 1 },
  G: { cx: 920, cy: 740, s: 0.5 },
  B: { cx: 540, cy: 1090, s: 1 },
  C: { cx: 1300, cy: 1090, s: 1 },
  E: { cx: 1300, cy: 390, s: 1 },
};
export const movimientosS06 = (b: Record<string, number>): Movimiento[] => [
  { id: 'M1', desde: b.m1, dura: b.dur_m1, de: 'A', a: 'G', peso: 'solemne', motivo: 'ver por dónde se va el mercurio (f16)' },
  { id: 'M2', desde: b.m2, dura: b.dur_m2, de: 'G', a: 'B', peso: 'solemne', motivo: 'entrar al «para qué» (f3)' },
  { id: 'M3', desde: b.m3, dura: b.dur_m3, de: 'B', a: 'C', peso: 'solemne', motivo: 'la piña sale del horno al camino' },
  { id: 'M4', desde: b.m4, dura: b.dur_m4, de: 'C', a: 'E', peso: 'solemne', motivo: 'subir al carril sin renglones (f17)' },
  { id: 'M5', desde: b.m5, dura: b.dur_m5, de: 'E', a: 'G', peso: 'solemne', motivo: 'abrir el mapa entero para Lima y el golpe' },
];
/* Pesos y duraciones medidos (guion §3.2 pedía `pesado` en 40–43 cuadros, estimando ≤ 1000 px/s): con `pesado` el punto más
   rápido de la banda pasa de 2000 px/s; `solemne` en 61–72 cuadros lo deja en 980–986 (scripts: informe_S06_v3.md). */
export const ENCUADRES_S06 = ENC;

// lugares del mundo (guion §4)
const P0 = { x: 600, y: 130 };
const NODO = { x: 1060, y: 230 };
const CANO_REY: Pt[] = [{ x: 430, y: 130 }, P0, { x: 780, y: 130 }, { x: 780, y: 270 }];
const CANO_REPARTO: Pt[] = [{ x: 780, y: 450 }, { x: 780, y: 740 }];
const SAG_DESVIO = 34;
const DESVIO = puntosCurva(P0, NODO, SAG_DESVIO);
const ROCA = { x: 780, y: 970 };
const HORNO = { cx: 780, cy: 1170, cuenco: 1250, fuego: 1330 };
/** La piña se forma dentro de la campana, apoyada en el cuenco (el guion la pone en y 1250; ahí pisaría el fuego). */
const PINA_B = { x: 780, y: 1170, alto: 200 };
const PINA_C = { x: 940, y: 1230, alto: 160 };
const BARRA = { x: 1540, y: 1220, ancho: 220 };
const RENGLONES = [1118, 1182, 1246, 1310, 1374, 1438];
const CAMINO = { x0: 940, x1: 1520, y: 1310 };
const ASIENTOS = [1120, 1240, 1360];
const FUNDICION = { x: 1540, y: 1310 };
const PINA2 = { x: 1060, y: 350, alto: 200 };
const FARDO = { x: 1460, y: 330 };
const CASETA = { x: 1620, y: 330 };
const LIMA = { x: 1700, y: 300 };
const RECUA = { alto: 200, base: 1310, frente: 75, carga: -17 };
/**
 * La recua (pantalla en C = mundo − 760): su centro va de 120 a 540 a paso constante entre `camina` y `baja` (se queda antes de
 * la barra, que ocupa x 668–892). Cada asiento se escribe cuando la pata delantera (centro + 75) cruza su x.
 */
const RECUA_X = [120, 540];
const recuaX = (f: number, b: Record<string, number>) => 760 + mix(RECUA_X[0], RECUA_X[1], clamp((f - b.camina) / (b.baja - b.camina)));
const cuadroAsiento = (x: number, b: Record<string, number>) => Math.round(b.camina + ((x - 760 - RECUA.frente - RECUA_X[0]) / (RECUA_X[1] - RECUA_X[0])) * (b.baja - b.camina));

/** Reloj del mundo: se detiene en las quietudes declaradas (predicción, antes del golpe, silencio). */
const QUIETUDES = (b: Record<string, number>): [number, number][] => [[b.prediccion, b.prediccion + 24], [2040, 2070], [b.corte_musica, b.bucle]];
const reloj = (f: number, q: [number, number][]) => q.reduce((t, [a, z]) => t - clamp(f - a, 0, z - a), f);

type Ctx = { f: number; t: number; d: FojaData; b: Record<string, number> };

/** Una piña (grabado PNG) en coordenadas del mundo: centro y alto de su alfa. */
const PinaPng: React.FC<{ x: number; y: number; alto: number; alfa: number; sombra?: boolean }> = ({ x, y, alto, alfa, sombra = true }) => {
  if (alfa <= 0.001) return null;
  const e = alto / PNG.pina.ah;
  const w = PNG.pina.w * e, h = PNG.pina.h * e;
  return <Img src={IMG.pina} style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: alfa, filter: sombra ? `drop-shadow(0 6px 6px ${TINTA.sombra})` : undefined }} />;
};

/** Lo que aún no se contó, en el plano general: punteado #7a705c α 0,6 (CLAUDE §4). */
const Pendiente: React.FC<{ d: string; alfa: number }> = ({ d, alfa }) => {
  const g = useTrazo();
  if (alfa <= 0.001) return null;
  return <path d={d} fill="none" stroke={TINTA.apagado} strokeWidth={g(4)} strokeDasharray={`${g(6)} ${g(12)}`} strokeLinecap="round" opacity={0.6 * alfa} />;
};

/** Los renglones del libro mayor bajo el camino (D6) y sus asientos: un trazo de tinta de 28 px. */
const Renglones: React.FC<{ alfa: number; tinta: number; punteado: boolean; asientos: number[] }> = ({ alfa, tinta, punteado, asientos }) => {
  const g = useTrazo();
  if (alfa <= 0.001) return null;
  const color = tinta > 0.5 ? TINTA.tinta : TINTA.apagado;
  return (
    <g opacity={alfa * (tinta > 0 ? mix(1, 0.55, tinta) : 1)}>
      {RENGLONES.map((y) => <line key={y} x1={1000} x2={1840} y1={y} y2={y} stroke={color} strokeWidth={g(4)} strokeDasharray={punteado ? `${g(6)} ${g(12)}` : undefined} />)}
      {ASIENTOS.map((x, i) => (asientos[i] > 0.001 ? (
        <line key={x} x1={x - 6} y1={CAMINO.y + 14} x2={x - 6 + 12 * asientos[i]} y2={CAMINO.y + 14 - 26 * asientos[i]} stroke={TINTA.tinta} strokeWidth={g(6)} strokeLinecap="round" />
      ) : null))}
    </g>
  );
};

/** Flecha de señal (lámina → su lugar): tinta de 6 px con punta abierta; no es una relación, señala. */
const Senal: React.FC<{ desde: Pt; hasta: Pt; k: number }> = ({ desde, hasta, k }) => {
  if (k <= 0.001) return null;
  const x = mix(desde.x, hasta.x, k), y = mix(desde.y, hasta.y, k);
  const ang = Math.atan2(hasta.y - desde.y, hasta.x - desde.x);
  const a1 = ang + Math.PI * 0.85, a2 = ang - Math.PI * 0.85;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      <path d={`M${desde.x} ${desde.y} L${x} ${y}`} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d={`M${x + Math.cos(a1) * 22} ${y + Math.sin(a1) * 22} L${x} ${y} L${x + Math.cos(a2) * 22} ${y + Math.sin(a2) * 22}`} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

/** Círculo de corrector a mano (el golpe): rojo de 6 px que se traza con `k` y cierra pasándose un poco. */
const CirculoCorrector: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => {
  if (k <= 0.001) return null;
  const d = `M${x + r * 0.95} ${y - r * 0.3} C ${x + r * 1.05} ${y + r * 0.75}, ${x - r * 0.7} ${y + r * 1.1}, ${x - r} ${y + r * 0.1} C ${x - r * 1.1} ${y - r * 0.9}, ${x + r * 0.5} ${y - r * 1.15}, ${x + r * 1.02} ${y - r * 0.2} L ${x + r * 0.9} ${y + r * 0.05}`;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      <path d={d} fill="none" stroke={TINTA.rojo} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
    </svg>
  );
};

/** El mundo de dos carriles (guion §4), dibujado en sus coordenadas. */
const ElMundo: React.FC<Ctx & { camK: number }> = ({ f, t, d, b }) => {
  const g = useTrazo();
  const q = QUIETUDES(b);
  const fm = reloj(f, q);
  // A · cerro (D11: la piña de la portada se vuelve el cerro), caño del rey, almacén, reparto
  const aCerro = tramo(f, b.a_cerro, 28, 'pesado');
  const ptsPortada = forma(FJ, 'pina', 540, 330, 520);
  const ptsCerro = forma(FJ, 'cerro', 276, 290, 360);
  const cerro = mezcla(ptsPortada, ptsCerro, aCerro);
  const rastroRey = kf(f, b.m2, 'corto') * (1 - kf(f, b.desvio2, 'corto'));
  // el desvío se lleva las gotas: desde «vendían» una de cada dos; desde «entregarlo», todas
  const pasaRey = ({ i, entra }: { i: number; entra: number }) => (entra < b.desvio + 14 ? true : entra < b.vacia ? i % 2 === 0 : false);
  const pasaDesvio = ({ i, entra }: { i: number; entra: number }) => entra >= b.desvio + 14 && (entra >= b.vacia || i % 2 === 1);
  const enGeneral = kf(f, b.m1 + 8, 'medio');
  // B · la gota, la molienda, la pella, el paño, el horno
  const yGota = (c: number) => mix(770, 886, tramo(c, b.gota_cae, b.contacto - b.gota_cae, 'tenso'));
  const vel = (yGota(f + 1) - yGota(f - 1)) * 15;
  const formaGota = f < b.contacto ? estiraCon(vel, 0.12) : por(impacto(t, b.contacto / 30, 0.12, 5), { sx: 1, sy: 1 });
  const gotaNace = kf(f, b.gota, 'medio');
  const gotaSale = kf(f, b.abre, 'micro');
  const pellaNace = tramo(f, b.separa + 8, 6, 'natural');
  const envuelve = kf(f, b.pano, 'medio');
  const exprime = tramo(f, b.exprime, 11, 'natural') * (1 - tramo(f, b.pano_sale, 4, 'ligero'));
  const panoSale = kf(f, b.pano_sale, 'micro');
  const cae = tramo(f, b.pella_cae, 14, 'tenso');
  const pellaY = mix(ROCA.y, HORNO.cuenco - 16, cae);
  const aPina = tramo(f, b.a_pina, 14, 'pesado');
  const ptsPella = forma(FJ, 'pella', ROCA.x, pellaY, 64).map((p) => ({ x: ROCA.x + (p.x - ROCA.x) * mix(1, 1.11, exprime), y: pellaY + (p.y - pellaY) / mix(1, 1.11, exprime) }));
  const pellaEnPina = forma(FJ, 'pella', PINA_B.x, HORNO.cuenco - 16, 64);
  const pinaB = afilar(forma(FJ, 'pina', PINA_B.x, PINA_B.y, PINA_B.alto), PINA_B.x, PINA_B.y, PINA_B.alto, kf(f, b.cono, 'micro'));
  const ptsPinaB = f < b.a_pina ? ptsPella : mezcla(pellaEnPina, pinaB, aPina);
  const pinaPngB = tramo(f, b.pina, 6, 'solemne');
  const horno = kf(f, b.pella_cae, 12, 'ligero');
  const fuego = tramo(f, b.pella_cae, 6, 'ligero') * (1 - kf(f, b.cono, 'corto'));
  // M3 · la piña viaja con la cámara; P4 · recua, fundición, barra
  const viaje = tramo(f, b.m3, b.dur_m3, 'solemne');
  const rx = recuaX(f, b);
  const sube = kf(f, b.recua, 'micro');
  const baja = tramo(f, b.baja, 10, 'natural');
  const enCarga = { x: rx + RECUA.carga, y: RECUA.base - RECUA.alto + 25 - 40 };
  let pinaO = { x: mix(PINA_B.x, PINA_C.x, viaje), y: mix(PINA_B.y, PINA_C.y, viaje), alto: mix(PINA_B.alto, PINA_C.alto, viaje) };
  if (f >= b.recua) pinaO = { x: mix(pinaO.x, enCarga.x, sube), y: mix(pinaO.y, enCarga.y, sube), alto: mix(PINA_C.alto, 90, sube) };
  if (f >= b.baja) pinaO = { x: mix(enCarga.x, BARRA.x, baja), y: mix(enCarga.y, BARRA.y, baja), alto: mix(90, 150, baja) };
  const aBarra = tramo(f, b.a_barra, 14, 'pesado');
  const barraPng = tramo(f, b.a_barra + 14, 6, 'natural');
  const vectorBarra = f >= b.a_barra - 2;
  const ptsBarra = mezcla(forma(FJ, 'pina', BARRA.x, BARRA.y, 150), forma(FJ, 'barra', BARRA.x, BARRA.y, BARRA.ancho), aBarra);
  // E · piña 2, asiento vacío, fardo y caseta, Lima; G · el viaje a Lima
  const crece = kf(f, b.pina2, 'medio');
  const viajeLima = tramo(f, b.viaje, b.lima - b.viaje - 4, 'natural');
  const p2 = { x: mix(PINA2.x, LIMA.x, viajeLima), y: mix(PINA2.y, LIMA.y - 40, viajeLima) - 4 * 120 * viajeLima * (1 - viajeLima), alto: mix(PINA2.alto * mix(0.2, 1, crece), 90, viajeLima) };
  const fardoX = mix(1940, FARDO.x, kf(f, b.fardo, 'paso', 'natural'));
  const lienzo = { w: MUNDO.w, h: MUNDO.h };
  return (
    <>
      <Lienzo ancho={MUNDO.w} alto={MUNDO.h}>
        {/* el carril oficial: renglones, camino, fundición (punteados hasta que la voz llega) */}
        <Renglones alfa={enGeneral * (f < b.m3 ? 0.6 : 1)} tinta={kf(f, b.renglones_tinta, 'corto')} punteado={f < b.m3}
          asientos={ASIENTOS.map((x) => kf(f, cuadroAsiento(x, b), 'micro'))} />
        <Pendiente d={`M${CAMINO.x0} ${CAMINO.y} L${CAMINO.x1} ${CAMINO.y}`} alfa={enGeneral * (1 - kf(f, b.m3, 'corto'))} />
        {f >= b.m3 ? <path d={`M${CAMINO.x0} ${CAMINO.y} L${CAMINO.x1} ${CAMINO.y}`} stroke={TINTA.tinta} strokeWidth={g(6)} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tramo(f, b.m3, b.dur_m3, 'natural')} /> : null}
        {f >= b.m1 ? <Disco x={FUNDICION.x} y={FUNDICION.y} r={14} llena={kf(f, b.fundicion, 'corto')} punteado={f < b.fundicion} alfa={f < b.fundicion ? 0.6 * enGeneral : 1} /> : null}
        {/* el horno, punteado en el general hasta que se cuenta */}
        <Pendiente d={`M${HORNO.cx - 130} ${HORNO.cy + 110} C ${HORNO.cx - 100} ${HORNO.cy + 10}, ${HORNO.cx - 46} ${HORNO.cy - 70}, ${HORNO.cx - 18} ${HORNO.cy - 110} M${HORNO.cx + 18} ${HORNO.cy - 110} C ${HORNO.cx + 46} ${HORNO.cy - 70}, ${HORNO.cx + 100} ${HORNO.cy + 10}, ${HORNO.cx + 130} ${HORNO.cy + 110}`} alfa={enGeneral * (1 - horno)} />
        <HornoCorte cx={HORNO.cx} cy={HORNO.cy} cuencoY={HORNO.cuenco} fuegoY={HORNO.fuego} k={horno} fuego={fuego} f={fm} />
        {/* A · el cerro */}
        {f >= b.a_cerro ? (
          <>
            <Contorno pts={cerro} relleno={TINTA.papelOscuro} llena={mix(1, 0.5, aCerro)} />
            <RayasCerro cx={276} cy={290} tam={360} k={kf(f, b.a_cerro + 28, 'corto')} />
          </>
        ) : null}
        {/* el caño del rey y el reparto; el desvío (D9) con sus gotas */}
        <Caudal id="s06-rey" puntos={CANO_REY} f={fm} k={kf(f, b.cano, 'medio')} corre={b.cano + 6} gotas={8} vel={4} pasa={pasaRey} bifurca={170} rastro={rastroRey} />
        <Caudal id="s06-reparto" puntos={CANO_REPARTO} f={fm} k={kf(f, b.reparto, 'medio')} corre={b.reparto + 6} gotas={5} vel={4} pasa={({ entra }) => entra < b.m2} rastro={rastroRey} />
        <Disco x={NODO.x} y={NODO.y} r={10} llena={kf(f, b.particulares, 'corto')} punteado={f < b.particulares} alfa={f < b.particulares ? 0.6 * enGeneral : 1} />
        {/* Lima: un disco al final del carril del desvío (ruta esquemática, ARB2-5) */}
        {f >= b.m1 ? <Disco x={LIMA.x} y={LIMA.y} r={14} llena={kf(f, b.lima, 'micro')} punteado={f < b.desvio2} alfa={f < b.desvio2 ? 0.6 * enGeneral : 1} /> : null}
        {f >= b.m1 && f < b.desvio2 ? <Pendiente d={`M${NODO.x + 14} ${NODO.y} C ${NODO.x + 260} ${NODO.y - 40}, ${LIMA.x - 300} ${LIMA.y + 40}, ${LIMA.x - 16} ${LIMA.y}`} alfa={enGeneral} /> : null}
        {f >= b.desvio2 ? <path d={`M${NODO.x + 14} ${NODO.y} C ${NODO.x + 260} ${NODO.y - 40}, ${LIMA.x - 300} ${LIMA.y + 40}, ${LIMA.x - 16} ${LIMA.y}`} fill="none" stroke={TINTA.apagado} strokeWidth={g(4)} strokeDasharray={`${g(14)} ${g(10)}`} opacity={kf(f, b.desvio2, 'corto')} /> : null}
        {/* B · la molienda, la pella, el paño */}
        <Molienda m={FJ.molienda} cx={ROCA.x} cy={ROCA.y} f={f} b={{ roca: b.roca, parte: b.parte, contacto: b.contacto, abre: b.abre, pega: b.pega, separa: b.separa, olvida: b.pella_cae }} />
        {f >= b.separa + 8 && f < b.pina + 6 ? <Contorno pts={ptsPinaB} relleno={aPina > 0 ? TINTA.papelOscuro : TINTA.mercurio} llena={aPina > 0 ? 1 : pellaNace} alfa={pellaNace * (1 - pinaPngB)} /> : null}
        {f >= b.a_pina ? <Poros fj={FJ} cx={PINA_B.x} cy={PINA_B.y} alto={PINA_B.alto} k={kf(f, b.poros, 20, 'ligero') * (1 - pinaPngB)} /> : null}
        <Pano x={ROCA.x} y={ROCA.y} r={34} envuelve={envuelve} exprime={exprime} alfa={1 - panoSale} />
        {/* tres gotitas caen del paño */}
        {f >= b.exprime && f < b.pano_sale + 8 ? [0, 1, 2].map((i) => {
          const u = tramo(f, b.exprime + 2 + i * 3, 8, 'tenso');
          return <circle key={i} cx={ROCA.x - 18 + i * 18} cy={ROCA.y + 40 + u * 70} r={6} fill={TINTA.mercurio} stroke={TINTA.mercurioContorno} strokeWidth={g(3)} opacity={u > 0 ? 1 - tramo(f, b.pano_sale, 8) : 0} />;
        }) : null}
        {/* las gotitas de la pella suben: el mercurio se va */}
        {f >= b.vapor && f < b.vapor + 18 ? [0, 1, 2].map((i) => {
          const u = tramo(f, b.vapor + i * 3, 12, 'ligero');
          return <circle key={i} cx={PINA_B.x - 14 + i * 14} cy={HORNO.cuenco - 30 - u * 170} r={5} fill={TINTA.mercurio} stroke={TINTA.mercurioContorno} strokeWidth={g(2)} opacity={1 - u} />;
        }) : null}
        {/* P4 · la piña al barra (D7) y el sello vacío */}
        {vectorBarra && f < b.a_barra + 20 ? <Contorno pts={ptsBarra} relleno={TINTA.papelOscuro} alfa={1 - barraPng} /> : null}
        <SelloVacio x={f >= b.baja ? mix(pinaO.x, BARRA.x, baja) : pinaO.x} y={f >= b.baja ? BARRA.y : pinaO.y} r={f >= b.recua ? mix(40, 26, sube * (1 - baja)) : 40} k={kf(f, b.sello_vacio, 'corto') * (1 - kf(f, b.sello, 'micro'))} />
        {/* E · el asiento vacío, la caseta, el trueque */}
        <Pendiente d={`M940 490 L1180 490`} alfa={kf(f, b.asiento_vacio, 'corto') / 0.6} />
        <Caseta x={CASETA.x} y={CASETA.y} k={kf(f, b.fardo, 'corto')} />
        {f >= b.pina2 ? (
          <>
            <Contorno pts={forma(FJ, 'pina', p2.x, p2.y, p2.alto)} relleno={TINTA.papelOscuro} alfa={crece} />
            <Poros fj={FJ} cx={p2.x} cy={p2.y} alto={p2.alto} k={kf(f, b.pina2 + 6, 'corto') * (1 - viajeLima)} />
            <SelloVacio x={p2.x} y={p2.y + 10} r={34 * (p2.alto / 200)} k={kf(f, b.sello_vacio2, 'corto')} />
          </>
        ) : null}
      </Lienzo>
      {/* flechas del mundo (en su lienzo, con el trazo a escala de pantalla) */}
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - 0.4 * rastroRey }}>
        <Flecha tipo="despojo" id="s06-desvio-d" desde={P0} hasta={NODO} sagita={SAG_DESVIO} k={kf(f, b.desvio, 14, 'tenso')} rastro={rastroRey} escala={g(1)} lienzo={lienzo} />
      </div>
      {/* las gotas desviadas corren encima de la dentada (se leen sobre papel, no bajo los dientes) */}
      <Lienzo ancho={MUNDO.w} alto={MUNDO.h}>
        <Caudal id="s06-desvio" puntos={DESVIO} f={fm} k={kf(f, b.desvio, 14, 'tenso')} corre={b.desvio + 14} gotas={8} vel={4} pasa={pasaDesvio} rastro={rastroRey} sinCauce />
      </Lienzo>
      <Flecha tipo="flujo" id="s06-quinto" desde={{ x: BARRA.x, y: 1150 }} hasta={{ x: BARRA.x, y: 1000 }} sagita={18} k={kf(f, b.flecha_quinto, 'medio')} escala={g(1)} lienzo={lienzo} />
      <Flecha tipo="flujo" id="s06-venta" desde={{ x: 1000, y: 1290 }} hasta={{ x: 1000, y: 890 }} sagita={-10} k={kf(f, b.venta, 'medio')} escala={g(1)} lienzo={lienzo} punteada />
      <Flecha tipo="flujo" id="s06-trueque-1" desde={{ x: 1170, y: 300 }} hasta={{ x: 1340, y: 300 }} sagita={24} k={kf(f, b.trueque1, 'medio')} escala={g(1)} lienzo={lienzo} />
      <Flecha tipo="flujo" id="s06-trueque-2" desde={{ x: 1340, y: 410 }} hasta={{ x: 1170, y: 410 }} sagita={17} k={kf(f, b.trueque2, 'medio')} escala={g(1)} lienzo={lienzo} />
      {/* la barrera: la ley corta la venta */}
      {f >= b.barrera ? <div style={{ position: 'absolute', left: 940, top: mix(990, 1045, tramo(f, b.barrera, 4, 'tenso')), width: 120, height: 10, background: TINTA.tinta, opacity: clamp((f - b.barrera) / 2) }} /> : null}
      {/* A · el almacén del rey */}
      <Lienzo ancho={MUNDO.w} alto={MUNDO.h}>
        <Almacen x0={660} x1={900} y0={270} y1={450} corona={{ x: 700, y: 300 }} k={kf(f, b.almacen, 'medio')} />
      </Lienzo>
      {/* la gota (la de la serie para S6) */}
      <GotaTinta id="s06-gota" x={780} y={yGota(f) - (1 - gotaNace) * 16} cuerpo={48 * mix(0.4, 1, gotaNace)} sx={formaGota.sx} sy={formaGota.sy} alfa={f >= b.gota ? gotaNace * (1 - gotaSale) : 0} />
      <Volutas id="s06-vapor" x={PINA_B.x - 30} y={HORNO.cy - 100} ancho={130} alto={180} sube={tramo(f, b.vapor + 6, 24, 'ligero')} alfa={1 - tramo(f, b.vapor + 34, 20, 'natural')} t={t} />
      {/* la piña oficial: PNG desde «la piña» hasta la fundición */}
      <PinaPng x={f >= b.a_barra - 2 ? BARRA.x : pinaO.x} y={pinaO.y} alto={pinaO.alto} alfa={f < b.pina ? 0 : pinaPngB * (f >= b.a_barra - 2 ? 0 : 1)} />
      {/* la barra sellada (cruce al grabado) y el sello */}
      {barraPng > 0 ? (() => {
        const e = BARRA.ancho / PNG.barra.aw;
        return <Img src={IMG.barra} style={{ position: 'absolute', left: BARRA.x - (PNG.barra.w * e) / 2, top: BARRA.y - (PNG.barra.h * e) / 2, width: PNG.barra.w * e, height: PNG.barra.h * e, opacity: barraPng, filter: `drop-shadow(0 6px 6px ${TINTA.sombra})` }} />;
      })() : null}
      <SelloTinta x={BARRA.x} y={BARRA.y} r={40} k={kf(f, b.sello, 'micro')} />
      {/* la recua lleva la piña por los renglones */}
      <Figura cuadros={IMG.recua} cx={rx} base={RECUA.base} alto={RECUA.alto} aspecto={PNG.recua.w / PNG.recua.h}
        paso={f > b.camina && f < b.baja ? (f - b.camina) : 0} vaiven={f > b.camina && f < b.baja ? 3 * Math.abs(Math.sin(((f - b.camina) / 12) * Math.PI)) : 0} k={kf(f, b.recua, 'corto')} />
      {f >= b.recua && f < b.baja + 10 ? <PinaPng x={pinaO.x} y={pinaO.y} alto={pinaO.alto} alfa={1} /> : null}
      {/* el fardo cruza la caseta sin detenerse */}
      {f >= b.fardo ? <Lienzo ancho={MUNDO.w} alto={MUNDO.h}><Fardo x={fardoX} y={FARDO.y} /></Lienzo> : null}
    </>
  );
};

export const S06v3: React.FC<{ data: FojaData }> = ({ data: d }) => {
  const f = useCurrentFrame();
  const t = f / d.fps;
  const b = d.beats, tx = d.textos;
  const movs = movimientosS06(b);
  const cam = camaraEn(f, ENC, movs, 'A');
  const quieta = !cam.moviendo;
  const bucle = f >= b.bucle;
  const portada = f < b.a_cerro + 6 || bucle;
  const mundoAlfa = bucle ? 0 : kf(f, b.a_cerro, 'corto');
  // P0 / P7: la piña de la portada, su etiqueta y la pregunta
  const portadaPina = bucle ? 1 : 1 - kf(f, b.a_cerro, 'corto');
  const portadaTexto = bucle ? 1 : 1 - kf(f, b.a_cerro, 'corto');
  // el libro del rey: dos renglones vacíos en «dos»; se llenan en rojo con cada pérdida
  const renglones = [
    { n: '1', y: 396, linea: kf(f, b.libro1, 'corto'), texto: tx.renglon1, escribe: kf(f, b.renglon1, 'medio'), repaso: kf(f, b.repaso, 'micro') },
    { n: '2', y: 460, linea: kf(f, b.libro2, 'corto'), texto: tx.renglon2, escribe: kf(f, b.renglon2, 'medio') },
  ];
  // rótulos de pantalla (entran con la cámara quieta)
  const R = (props: { t: string; x: number; y: [number, number]; entra: number; sale: number; tam?: number; alinea?: 'izq' | 'der' | 'centro'; alfa?: number; color?: string; fuente?: boolean }) => {
    const k = vive(f, props.entra, props.sale, 'corto', 'micro');
    if (k <= 0.001) return null;
    const esFuente = props.fuente ?? false;
    return <Rotulo texto={props.t} x={props.x} y={props.y} tam={props.tam ?? (esFuente ? 36 : 48)} alinea={props.alinea} k={k} placa={!esFuente} halo={esFuente}
      alfa={props.alfa ?? (esFuente ? 0.85 : 1)} color={props.color} peso={esFuente ? 500 : 600} />;
  };
  const pantalla = (p: Pt) => aPantalla(p, cam);
  const nodo = pantalla(NODO), caseta = pantalla(CASETA);
  return (
    <AbsoluteFill style={{ background: TINTA.papel, overflow: 'hidden' }}>
      <Papel />
      {/* el mundo bajo la cámara */}
      {mundoAlfa > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: mundoAlfa }}>
          <Mundo cam={cam} ancho={MUNDO.w} alto={MUNDO.h}>
            <ElMundo f={f} t={t} d={d} b={b} camK={cam.k} />
          </Mundo>
        </div>
      ) : null}
      {/* las láminas pegadas: la prueba del lugar (4,5 s en total) */}
      {f >= b.lamina_horno && f < b.lamina_horno_sale + 8 ? (
        <>
          <Lamina id="s06-horno" caja={{ x: 96, y: 520, w: 360, h: 240 }} tiras={[{ src: IMG.horno, w: 2688 * (360 / 1210) }]} alto={1520 * (360 / 1210)}
            dx={-0.27 * 2688 * (360 / 1210)} dy={-0.15 * 1520 * (360 / 1210)} alfa={kf(f, b.lamina_horno, 'corto') * (1 - kf(f, b.lamina_horno_sale, 'corto'))} />
          <div style={{ opacity: 1 - kf(f, b.lamina_horno_sale, 'corto') }}><Senal desde={{ x: 456, y: 640 }} hasta={{ x: 640, y: 900 }} k={kf(f, b.lamina_horno + 4, 'medio')} /></div>
        </>
      ) : null}
      {f >= b.lamina_noche && f < b.lamina_noche_sale + 8 ? (
        <>
          <Lamina id="s06-noche" caja={{ x: 560, y: 500, w: 400, h: 240 }} tiras={[{ src: IMG.noche, w: 2688 * (400 / 968) }]} alto={1520 * (400 / 968)}
            dx={-0.44 * 2688 * (400 / 968)} dy={-0.42 * 1520 * (400 / 968)} alfa={kf(f, b.lamina_noche, 'corto') * (1 - kf(f, b.lamina_noche_sale, 'corto'))} />
          <div style={{ opacity: 1 - kf(f, b.lamina_noche_sale, 'corto') }}><Senal desde={{ x: 560, y: 700 }} hasta={{ x: 400, y: 720 }} k={kf(f, b.lamina_noche + 4, 'medio')} /></div>
        </>
      ) : null}

      {/* P0 / P7 · la portada (y el bucle: el mismo cuadro, cambiado) */}
      {portada ? (
        <>
          <Img src={IMG.pina} style={{ position: 'absolute', left: 540 - (PNG.pina.w * 520) / PNG.pina.ah / 2, top: 820 - (PNG.pina.h * 520) / PNG.pina.ah / 2, width: (PNG.pina.w * 520) / PNG.pina.ah, height: (PNG.pina.h * 520) / PNG.pina.ah, opacity: portadaPina, filter: `drop-shadow(0 6px 6px ${TINTA.sombra})` }} />
          <Etiqueta x0={700} x1={900} y0={588} y1={652} ancla={{ x: 700, y: 560 }} k={portadaTexto}>
            <Rotulo texto={tx.del_rey} x={716} y={[588, 652]} tam={48}>
              {bucle ? <Tachon k={kf(f, b.tachon, 'corto')} semilla="s06v3-del-rey" /> : null}
            </Rotulo>
          </Etiqueta>
          {bucle ? <Rotulo texto={tx.para_otros} x={700} y={[668, 716]} tam={48} cursiva peso={600} aMano k={kf(f, b.otros, 'medio')} /> : null}
          {[tx.pregunta_1, tx.pregunta_2].map((p, i) => (
            <Rotulo key={p} texto={p} x={540} alinea="centro" y={i ? [1196, 1260] : [1120, 1184]} tam={64} peso={600} k={portadaTexto} />
          ))}
        </>
      ) : null}
      <FichaFoja texto={tx.ficha} f={f} sale={b.ficha_sale} />

      {/* el foco del golpe: el resto del mapa se apaga un paso bajo un velo de papel; los dos lugares de la pérdida quedan a la vista */}
      {quieta && !bucle && f >= b.golpe ? (
        <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
          <defs>
            <mask id="s06v3-foco" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
              <rect x={0} y={500} width={1080} height={760} fill="#fff" />
              <circle cx={nodo.x} cy={nodo.y + 65} r={100} fill="#000" />
              <circle cx={caseta.x} cy={caseta.y} r={70} fill="#000" />
            </mask>
          </defs>
          <rect x={0} y={500} width={1080} height={760} fill={TINTA.papel} opacity={0.55 * kf(f, b.golpe, 'medio')} mask="url(#s06v3-foco)" />
        </svg>
      ) : null}
      {/* P1 · el monopolio (A) */}
      {R({ t: tx.mina, x: 96, y: [980, 1028], entra: b.cano + 2, sale: b.salen_a })}
      {R({ t: tx.monopolio, x: 96, y: [520, 568], entra: b.monopolio + 2, sale: b.salen_a })}
      {R({ t: tx.monopolio_f, x: 96, y: [576, 612], entra: b.monopolio + 6, sale: b.salen_a, fuente: true })}
      {R({ t: tx.almacen, x: 900, alinea: 'der', y: [980, 1028], entra: b.almacen + 2, sale: b.salen_a })}
      {/* P2 · el robo, adelantado (G) */}
      {R({ t: tx.esquema, x: 96, y: [1214, 1250], entra: b.esquema, sale: b.salen_g, fuente: true })}
      {R({ t: tx.despojo, x: 400, y: [516, 564], entra: b.desvio + 2, sale: b.salen_g, color: TINTA.despojo })}
      {R({ t: tx.particulares, x: 640, y: [600, 648], entra: b.particulares + 2, sale: b.salen_g })}
      {R({ t: tx.ulloa, x: 640, y: [656, 692], entra: b.particulares + 6, sale: b.salen_g, fuente: true })}
      {R({ t: tx.almacen, x: 300, y: [750, 798], entra: b.almacen2, sale: b.salen_g })}
      {/* P3 · el para qué y el proceso (B) */}
      {R({ t: tx.azogue, x: 96, y: [536, 584], entra: b.prediccion, sale: b.contacto })}
      {R({ t: tx.barba, x: 96, y: [1180, 1216], entra: b.barba, sale: b.salen_b, fuente: true })}
      {R({ t: tx.molido, x: 96, y: [736, 784], entra: b.parte + 2, sale: b.molido_sale, alfa: mix(1, 0.75, kf(f, b.separa, 'corto')) })}
      {R({ t: tx.plata, x: 96, y: [816, 864], entra: b.plata + 2, sale: b.salen_b })}
      {R({ t: tx.exprime, x: 96, y: [896, 944], entra: b.pano, sale: b.exprime_sale })}
      {R({ t: tx.calienta, x: 96, y: [976, 1024], entra: b.calienta, sale: b.salen_b, alfa: mix(1, 0.75, kf(f, b.pina, 'corto')) })}
      {R({ t: tx.pina, x: 96, y: [1060, 1132], tam: 72, entra: b.pina + 2, sale: b.salen_b })}
      {/* P4 · el camino y el quinto (C) */}
      {R({ t: tx.sin_sellar, x: 96, y: [560, 608], entra: b.sello_vacio + 2, sale: b.a_barra })}
      {R({ t: tx.q92, x: 96, y: [616, 652], entra: b.sello_vacio + 6, sale: b.a_barra, fuente: true })}
      {R({ t: tx.fundicion, x: 900, alinea: 'der', y: [1124, 1172], entra: b.fundicion + 2, sale: b.fundicion_sale })}
      {R({ t: tx.quinto, x: 900, alinea: 'der', y: [680, 728], entra: b.quinto_real + 2, sale: b.fraude })}
      {R({ t: tx.q92, x: 900, alinea: 'der', y: [736, 772], entra: b.quinto_real + 6, sale: b.fraude, fuente: true })}
      {R({ t: tx.quintar, x: 900, alinea: 'der', y: [560, 608], entra: b.quintar, sale: b.salen_quintar })}
      {R({ t: tx.quintar_f, x: 900, alinea: 'der', y: [616, 652], entra: b.quintar + 4, sale: b.salen_quintar, fuente: true })}
      {R({ t: tx.venta, x: 96, y: [616, 664], entra: b.venta + 2, sale: b.salen_quintar })}
      {R({ t: tx.prohibido_1, x: 320, y: [812, 860], entra: b.barrera + 2, sale: b.fraude })}
      {R({ t: tx.prohibido_2, x: 320, y: [868, 916], entra: b.barrera + 4, sale: b.fraude })}
      {R({ t: tx.q129, x: 320, y: [924, 960], entra: b.barrera + 8, sale: b.fraude, fuente: true })}
      {R({ t: tx.pregunta3, x: 96, y: [520, 576], tam: 56, entra: b.pregunta2, sale: b.fraude_sale })}
      {/* P5 · el desvío y el contrabando (E) */}
      {R({ t: tx.ulloa, x: 96, y: [520, 556], entra: b.desvio2, sale: b.salen_attr, fuente: true })}
      {R({ t: tx.q84, x: 96, y: [576, 612], entra: b.quiroz84 + 2, sale: b.salen_attr, fuente: true })}
      {R({ t: tx.sin_sellar, x: 96, y: [1010, 1058], entra: b.sin_sellar2 + 2, sale: b.salen_e })}
      {R({ t: tx.q92, x: 96, y: [1066, 1102], entra: b.sin_sellar2 + 6, sale: b.salen_e, fuente: true })}
      {R({ t: tx.contrabando, x: 900, alinea: 'der', y: [1010, 1058], entra: b.contrabando + 2, sale: b.salen_e })}
      {R({ t: tx.q9293, x: 900, alinea: 'der', y: [1066, 1102], entra: b.contrabando + 6, sale: b.salen_e, fuente: true })}
      {/* P6 · Lima y el golpe (G) */}
      {R({ t: tx.esquema, x: 96, y: [1214, 1250], entra: b.esquema2, sale: bucle ? 0 : Infinity, fuente: true })}
      {R({ t: tx.comerciantes, x: 900, alinea: 'der', y: [520, 568], entra: b.comerciantes + 2, sale: bucle ? 0 : Infinity })}
      {R({ t: tx.q93, x: 900, alinea: 'der', y: [576, 612], entra: b.comerciantes + 6, sale: bucle ? 0 : Infinity, fuente: true })}
      {!bucle ? (
        <>
          <CirculoCorrector x={nodo.x} y={nodo.y + 65} r={80} k={quieta ? kf(f, b.golpe, 8, 'ligero') : 0} />
          <CirculoCorrector x={caseta.x} y={caseta.y} r={50} k={quieta ? kf(f, b.golpe + 4, 8, 'ligero') : 0} />
        </>
      ) : null}

      {/* el libro del rey: fijo toda la pieza */}
      <LibroRey renglones={renglones} nota={{ texto: tx.alcabala, y: 466, k: kf(f, b.alcabala, 'corto') }} />
      {/* la palabra clave única */}
      <PalabraClave texto={tx.fraude} velo={kf(f, b.fraude, 'corto')} k={kf(f, b.fraude, 'corto', 'ligero')} sale={kf(f, b.fraude_sale, 'micro')} />

      {/* las marcas fijas de la foja */}
      <Riel marcas={d.riel} />
      <Folio n={d.folio} />
      <Rubrica k={kf(f, b.rubrica, 18, 'ligero')} />
      <FolioSiguiente n={d.folio + 1} k={kf(f, b.folio_sig, 8, 'ligero')} />
      <SubtitulosFoja c={f} palabras={d.subtitulos} tam={64} />
      <Banda data={d} />
    </AbsoluteFill>
  );
};
