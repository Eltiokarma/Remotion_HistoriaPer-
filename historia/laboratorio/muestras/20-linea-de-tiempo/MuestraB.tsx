import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Acta, selloContinua } from '../../../src/components/expediente/Acta';
import { MarcoBando, bandoDe, type Bando } from '../../../src/components/expediente/Bandos';
import { camara3D, Capa, LuzTablero, Mundo3D, vaYVuelve, vistaDe, type Camara, type Toma3D } from '../../../src/components/expediente/Camara3D';
import { Cartulina, Hilo, Pieza, TINTA } from '../../../src/components/expediente/Corcho';
import { CorchoSinFin } from '../../../src/components/expediente/CorchoSinFin';
import { Cuervo, POSES_CUERVO, rutaCuervo, type PoseCuervo } from '../../../src/components/expediente/Cuervo';
import { Escenario, type CapaEscenario } from '../../../src/components/expediente/Escenario';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { enFoco } from '../../../src/components/expediente/Foco';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { anoDeX, esquemaLinea, RielCuadro, RielMundo, xDeAno, xDeFecha, type EstadoHito } from '../../../src/components/expediente/Linea';
import { Exageracion, Recorte } from '../../../src/components/expediente/Recorte';
import { Sorpresa } from '../../../src/components/expediente/Sorpresa';
import { sombraCaja } from '../../../src/components/expediente/sombras';
import { CarpetaQueCruza, CruzaYTapa, mitadDeCruce, tomaAVentana } from '../../../src/components/expediente/Transiciones';
import { FueraDeMarco, salida, Utileria } from '../../../src/components/expediente/Utileria';
import { asienta, clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { compartido } from '../../../src/estilo/recursos';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, nombreCorto, persona, relacion } from '../18-expediente/datos';
import lineaJson from './linea-b.json';
import tiempos from './tiempos-b.json';

/**
 * Muestra 20 · pasada B (Gerson: «más detallado y visual»). El mismo tramo, la misma voz y los mismos datos que la A
 * (`Muestra.tsx`, que queda como estaba); cambia la puesta en cuadro:
 *
 *  - **encuadre**: la cámara va a lo que se nombra (ocupa de un tercio a la mitad del cuadro); el plano abierto solo es la
 *    llegada del viaje, con el tramo poblado;
 *  - **densidad con sentido**: junto a cada hito, recortes del mundo de ese hecho (la vara y la casa del corregidor; la
 *    bocamina, el horno y el frasco de azogue de Huancavelica; la llave de la caja real en 1633…), a distintas alturas;
 *  - **profundidad en los planos quietos**: capas en Z reales (corcho 0 · cinta 10 · piezas 26 · mascotas 40–60 · recortes
 *    90–190) y una deriva lenta del punto de fuga y del giro;
 *  - **el reparto con vida**: paneo sobre el fondo 4k, polvo de las mulas, y el cuervo roba una moneda de la mesa y SALE del
 *    marco de la foto hacia el corcho (escalón 1);
 *  - **escalón 2**: el gato se asoma detrás de la barra de Amat, ve la cifra y salta; después, la sorpresa sobre ocre;
 *  - **actas que se leen**: menos campos, letra grande, a máquina a 22 letras por segundo.
 *
 *  - **riel arriba** (Gerson, 2026-12-01, tras ver la A): la cinta va en la parte superior del cuadro y todo cuelga debajo,
 *    en dos franjas; ninguna flecha cruza la cinta. Cuando la cámara baja y la cinta sale de cuadro, queda el riel de cuadro,
 *    también arriba;
 *  - la voz termina en «diez mil pesos»: la frase del premio se regraba en el episodio.
 *
 * 76,3 s. Los tiempos de voz vienen de `tiempos-b.json` (`construir.py --b`): nada entra antes de ser nombrado.
 */
export const TOTAL_20B = 2310;

const linea = esquemaLinea.parse(lineaJson);
const EN = tiempos.en as Record<string, number>;
const cae = (id: string) => EN[id] + 0.42;
const X = (ano: number) => xDeAno(linea, ano);

const RT = 'videos/003-la-deuda-defraudada/imagenes/retratos/';
const EXP = 'compartido/imagenes/expediente/';
const REC = `${EXP}recortes/`;
const VOZ = 'videos/005-la-plata-y-el-mercurio/voz/';
const RECORTE = { cx: 0.5, cy: 0.42, ancho: 0.5 };
const ORIGEN: [number, number] = [2048, 2048];

// --- tiempos de dirección -----------------------------------------------------------------------------------------
const ZOOM = 8.95, ZOOM_DURA = 1.35, VUELTA = 13.7, VUELTA_DURA = 1.5;
const VIAJE = 19.6, VIAJE_DURA = 4.5;
const CERCA = 40.3, LEJOS = 44.25;
const SORPRESA = 47.6, SORPRESA_DURA = 1.2, VUELVE = SORPRESA + SORPRESA_DURA;
const PREMIO = 50.0; // en el silencio después de la sorpresa: la cámara va a Amat y cae la utilería
const CRUCE = 53.3, CRUCE_DURA = 1.0;
const ACTAS = mitadDeCruce(CRUCE, CRUCE_DURA);
const ACTA_2 = 63.3;
const LEYENDA = 73.6;
const CPS = 28; // la máquina escribe a 28 letras por segundo; cada acta queda en pantalla lo que se tarda en leerla a 17

// --- el mundo: la cinta en y = 0, ARRIBA; todo cuelga debajo (etiquetas en dos franjas: 205 y 345 px) ------------
/** y de la cámara para que la cinta quede en el borde de arriba del cuadro a esa escala (110 px de aire para el corredor). */
const conRiel = (escala: number) => 540 / escala - 110;
const CORR = { x: 900, y: 470, ancho: 460 };
const FOTO_REP = { x: 1750, y: 450, ancho: 600 };
const VENTANA = { x: FOTO_REP.x, y: FOTO_REP.y - 21, ancho: 568 };
const ULLOA = { x: xDeFecha(linea, '1758') - 220, y: 720, ancho: 250 };
const AMAT = { x: X(1761), y: 640, ancho: 250 };
const HOLGADO = { x: X(1762) + 420, y: 730, ancho: 220 };
const MEDIO = { x: 6230, y: conRiel(0.88), escala: 0.88 };
const PERCHA_A: [number, number] = [1300, 372]; // y la de la década de 1560
const PERCHA: [number, number] = [6765, 730]; // la chinche donde se posa el cuervo al llegar
const LEY = { x: 9600, y: -1500 };
const altoFoto = (ancho: number) => (ancho * 0.88) / 0.8 + ancho * 0.26;
const chinche = (ancho: number, lado: -1 | 1, color: 'crema' | 'negra' = 'crema') => ({ color, dx: lado * ancho * 0.3, dy: -altoFoto(ancho) / 2 + 12, tam: 40 });

const TOMAS: Toma3D[] = [
  // «el reparto»: la cámara corre a la derecha, a la foto que va a caer
  { en: 6.9, dura: 0.95, x: 1420, y: conRiel(1.12), escala: 1.12, peso: 'pesado' },
  tomaAVentana(VENTANA, ZOOM, ZOOM_DURA),
  { en: VUELTA, dura: VUELTA_DURA, x: 1290, y: conRiel(1.02), escala: 1.02, peso: 'solemne' },
  // «la década de 1560»: vuelve al hito y a la barra que arranca
  { en: 16.0, dura: 1.0, x: 800, y: conRiel(1.14), escala: 1.14, peso: 'pesado' },
  // el viaje llega a un plano abierto con el tramo poblado
  { en: VIAJE, dura: VIAJE_DURA, x: 6200, y: conRiel(0.8), escala: 0.8, peso: 'solemne', anticipa: 0.012 },
  // «el fiscal Diego de Holgado»: baja a Ulloa y al fiscal (la cinta sale de cuadro: queda el riel de cuadro)
  { en: 25.2, dura: 0.95, x: 6330, y: conRiel(0.92), escala: 0.92, peso: 'pesado' },
  // «el nuevo virrey, Manuel de Amat»: un paso hacia él
  { en: 31.7, dura: 1.0, x: 6400, y: conRiel(1.08), escala: 1.08, peso: 'pesado' },
  // «iniciaron nuevas investigaciones»: se abre para ver a los tres, con la cinta arriba
  { en: 34.0, dura: 1.0, x: MEDIO.x, y: MEDIO.y, escala: MEDIO.escala, peso: 'solemne' },
  { en: CERCA, dura: 1.0, x: AMAT.x - 10, y: AMAT.y - 30, escala: 1.6, fugaX: -170, fugaY: 60, peso: 'pesado' },
  { en: LEJOS, dura: 1.0, x: MEDIO.x, y: MEDIO.y, escala: MEDIO.escala, fugaX: 0, fugaY: 0, peso: 'pesado' },
  { en: PREMIO, dura: 0.85, x: AMAT.x + 20, y: AMAT.y + 50, escala: 1.5, peso: 'pesado' },
  { en: LEYENDA - 0.02, dura: 0.02, x: LEY.x, y: LEY.y + 20, escala: 1.12, peso: 'natural' },
];

/** La cámara de la escena (cámara inicial: el corregidor y su cinta, cerca). */
const camaraBase = (t: number): Camara => {
  const c = camara3D(t, { x: 760, y: conRiel(1.2), escala: 1.2 }, TOMAS);
  const k = vaYVuelve(t, VIAJE, VIAJE_DURA, 0.3, 0.45);
  c.giroY += 17 * k; c.fugaX += 420 * k; c.giroX += 2 * k;
  return c;
};
/** Con la deriva lenta: en los planos quietos el punto de fuga y el giro se mueven apenas, y las capas en Z se separan. */
const camaraEn = (t: number): Camara => {
  const c = camaraBase(t);
  const d = clamp((2.4 - c.escala) / 0.9); // dentro de la foto (×3,4) no hay deriva: ahí manda el paneo del escenario
  c.fugaX += d * 130 * Math.sin((2 * Math.PI * t) / 17);
  c.fugaY += d * 70 * Math.sin((2 * Math.PI * t) / 11 + 1);
  c.giroY += d * 1.5 * Math.sin((2 * Math.PI * t) / 23 + 2);
  c.giroX += d * 0.8 * Math.sin((2 * Math.PI * t) / 19 + 0.5);
  return c;
};

const cursorEn = (t: number, c: Camara): number => anoDeX(linea, c.x + mix(-460, 140, tramo(t, VIAJE, VIAJE_DURA, 'solemne')));

const TICS: number[] = (() => {
  const marcas = [1600, 1633, 1650, 1700, 1749, 1758];
  const out: number[] = [];
  let previo = cursorEn(VIAJE, camaraBase(VIAJE));
  for (let f = Math.round(VIAJE * FPS) + 1; f <= Math.round((VIAJE + VIAJE_DURA) * FPS); f++) {
    const a = cursorEn(f / FPS, camaraBase(f / FPS));
    for (const m of marcas) if (previo < m && a >= m) out.push(f / FPS);
    previo = a;
  }
  return out;
})();

// --- piezas chicas ------------------------------------------------------------------------------------------------

const Tira: React.FC<{ x: number; y: number; texto: string; tam?: number; k?: number; rot?: number; sub?: string; filete?: string; ancla?: 'centro' | 'izq' }> = ({
  x, y, texto, tam = 30, k = 1, rot = -1, sub, filete = TINTA, ancla = 'centro',
}) => (k <= 0 ? null : (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${ancla === 'centro' ? '-50%' : '0'}, -50%) rotate(${rot}deg) scale(${mix(1.18, 1, k)})`, opacity: clamp(k * 3),
    background: '#f1eadb', color: TINTA, padding: `${tam * 0.32}px ${tam * 0.6}px ${tam * 0.26}px`, borderLeft: `${Math.max(4, tam * 0.2)}px solid ${filete}`, boxShadow: sombraCaja(3, tam / 26), whiteSpace: 'nowrap' }}>
    <div style={{ fontFamily: fuente.maquina, fontSize: tam, lineHeight: 1.1, letterSpacing: '0.03em' }}>{texto}</div>
    {sub ? <div style={{ fontFamily: fuente.mono, fontSize: tam * 0.62, lineHeight: 1.2, color: '#6b5332', marginTop: tam * 0.1 }}>{sub}</div> : null}
  </div>
));

const Voz: React.FC = () => (
  <>
    {tiempos.clips.map((c) => {
      const frames = Math.round((c.hasta - c.desde) * FPS);
      return (
        <Sequence key={c.id} from={Math.round(c.en * FPS)} durationInFrames={frames} layout="none" name={`voz ${c.id}`}>
          <Audio src={staticFile(`${VOZ}${c.escena}.mp3`)} trimBefore={Math.round(c.desde * FPS)}
            volume={(f) => interpolate(f, [0, 5, frames - 6, frames], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
        </Sequence>
      );
    })}
  </>
);

/**
 * Un recorte del mundo de un hito, levitando a `z` px del corcho (su capa propia: con la deriva de la cámara se separa
 * del tablero). `px`: tamaño del PNG. Los de Higgsfield ya traen semitono y borde.
 */
const Mundo: React.FC<{ id: string; src: string; x: number; y: number; ancho: number; z: number; rot?: number; en: number; t: number; desde?: [number, number]; apaga?: number }> = ({
  id, src, x, y, ancho, z, rot = 0, en, t, desde = [0, -180], apaga = 0,
}) => (
  <Capa z={z} opacidad={apaga > 0 ? 1 - apaga : undefined}>
    <Recorte id={id} t={t} x={x} y={y} ancho={ancho} rot={rot} src={src} semitono={false} borde={0} entra={en} desde={desde} flota={5} />
  </Capa>
);

// --- el escenario del reparto --------------------------------------------------------------------------------------

const MULAS = [
  { id: 'mula-telas', destino: 1360, y: 566, ancho: 330, p: 0.5 },
  { id: 'mula-cajones', destino: 930, y: 590, ancho: 350, p: 0.56 },
  { id: 'mula-sacos', destino: 480, y: 612, ancho: 372, p: 0.62 },
];
const E_CUERVO = 250 / 834; // el cuervo dentro de la escena: 250 px de alto de pie
const LLEGA = 11.95, PICOTEA = 12.35, TIENE = 13.15; // el cuervo en la mesa

const polvo = (d: number, alfa: number) => (
  <div style={{ position: 'absolute', left: -d / 2, top: -d / 2, width: d, height: d, borderRadius: '50%',
    background: `radial-gradient(circle, rgba(214,180,128,${alfa}) 0%, rgba(214,180,128,${alfa * 0.45}) 45%, rgba(214,180,128,0) 70%)` }} />
);

const capasDelReparto = (t: number): CapaEscenario[] => {
  const capas: CapaEscenario[] = [
    { id: 'fondo', src: `${EXP}escenarios/reparto/fondo-pueblo.jpg`, x: 960, y: 520, ancho: 2620, profundidad: 0, origen: '50% 50%' },
    // bruma de polvo al ras del suelo, lejos: separa el pueblo de la plaza
    { id: 'bruma', x: 960, y: 690, ancho: 0, profundidad: 0.2, nodo: <div style={{ position: 'absolute', left: -1500, top: -60, width: 3000, height: 120, background: 'linear-gradient(180deg, rgba(226,200,160,0) 0%, rgba(226,200,160,.34) 50%, rgba(226,200,160,0) 100%)' }} /> },
  ];
  MULAS.forEach((m, i) => {
    const en = EN.esc_mulas + i * 0.4;
    const k = tramo(t, en, 2.3, 'natural');
    if (k <= 0) return;
    const x = mix(-340 - i * 60, m.destino, k);
    const paso = (x / 62) * Math.PI;
    const anda = 1 - tramo(t, en + 2.0, 0.5, 'natural');
    // polvo de los cascos: tres bocanadas que se quedan atrás, crecen y se van
    for (let j = 0; j < 3; j++) {
      const fase = ((t - en) * 1.7 + j / 3) % 1;
      if (anda <= 0.02) break;
      capas.push({ id: `${m.id}-polvo${j}`, x: x - m.ancho * 0.36 - fase * 110, y: m.y + m.ancho * 0.42 - fase * 34, ancho: 0, profundidad: m.p + 0.02,
        opacidad: anda * Math.sin(fase * Math.PI), nodo: polvo(60 + fase * 150, 0.5) });
    }
    capas.push({ id: m.id, src: `${EXP}escenarios/reparto/${m.id}.png`, x, y: m.y - Math.abs(Math.sin(paso)) * 7 * anda, ancho: m.ancho, profundidad: m.p,
      giro: Math.sin(paso) * 1.3 * anda + asienta(t, en + 2.3, 1.2, 12, 6), sombra: { ancho: m.ancho * 0.8, dy: m.ancho * 0.44, alfa: 0.5 } });
  });
  const kM = tramo(t, EN.esc_mesa, 0.7, 'pesado');
  if (kM > 0) {
    capas.push({ id: 'mesa', src: `${EXP}escenarios/reparto/mesa-mercancias.png`, x: 1040, y: mix(1560, 1040, kM) + asienta(t, EN.esc_mesa + 0.7, 9, 14, 7), ancho: 1560, profundidad: 1, origen: '50% 50%' });
    // el polvo que levanta la mesa al asentarse
    const kp = tramo(t, EN.esc_mesa + 0.6, 0.9, 'ligero');
    if (kp > 0 && kp < 1) capas.push({ id: 'mesa-polvo', x: 1040, y: 1000, ancho: 0, profundidad: 0.95, opacidad: Math.sin(kp * Math.PI) * 0.9,
      nodo: <div style={{ position: 'absolute', left: -800 - kp * 120, top: -70 - kp * 50, width: 1600 + kp * 240, height: 150, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(214,180,128,.6) 0%, rgba(214,180,128,0) 70%)' }} /> });
  }
  // escalón 1: el cuervo baja a la mesa, picotea una moneda y se la lleva
  if (t >= LLEGA && t < VUELTA + 0.25) {
    const pose: PoseCuervo = t < PICOTEA ? 'aterriza' : t < TIENE ? 'picotea-moneda' : 'moneda';
    const m = POSES_CUERVO[pose];
    const kl = tramo(t, LLEGA, 0.4, 'natural');
    const pica = pose === 'picotea-moneda' ? Math.abs(Math.sin((t - PICOTEA) * 9)) * 5 : 0;
    const sale = tramo(t, VUELTA, 0.25, 'tenso');
    capas.push({ id: 'cuervo', src: `compartido/${rutaCuervo(pose)}`, x: 1560 + (m.w / 2 - m.apoyo[0]) * E_CUERVO, y: mix(380, 836, kl) - (m.h * E_CUERVO) / 2 + pica - sale * 60, ancho: m.w * E_CUERVO,
      profundidad: 1, opacidad: 1 - sale, giro: pose === 'picotea-moneda' ? pica * 0.5 : 0, origen: '40% 100%' });
  }
  return capas;
};

// --- la muestra ---------------------------------------------------------------------------------------------------

export const MuestraLineaDeTiempoB: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cam = camaraEn(t);
  const vista = vistaDe(cam);
  const corr = persona('corregidores'), ulloa = persona('ulloa'), amat = persona('amat'), holgado = persona('holgado'), fuenteP = persona('la_fuente');
  const rReparto = relacion('corregidores', 'indios_tributarios', 'flujo');
  const rInvest = relacion('amat', 'ulloa', 'denuncia');
  const rSoborno = relacion('ulloa', 'amat', 'dinero');

  const enZonaA = cam.x < 3400, enViaje = cam.x > 1400 && cam.x < 5400, enZonaB = cam.x > 4300 && cam.y > -900, enLeyenda = t >= LEYENDA;
  const dentro = tramo(t, ZOOM + ZOOM_DURA * 0.55, 0.5, 'natural') * (1 - tramo(t, VUELTA, 0.45, 'natural'));

  const kViaje = tramo(t, VIAJE, VIAJE_DURA, 'solemne');
  const cursor = cursorEn(t, cam);
  const pasa = (ano: number) => clamp(1 - Math.abs(cursor - ano) / 22);
  const estados: Record<string, EstadoHito> = {
    'h-corregidor-1560': t >= EN['h-corregidor-1560'] ? {
      en: EN['h-corregidor-1560'], foco: 1 - 0.5 * kViaje,
      barraHasta: mix(1560, anoDeX(linea, cam.x + 1700), tramo(t, EN['h-corregidor-1560'] + 0.45, 1.5, 'pesado')),
    } : {},
    'h-venta-1633': { en: -1, foco: pasa(1633) },
    'h-informe-1749': { en: -1, foco: pasa(1749) },
    'h-ulloa-1758': { en: -1, foco: 1 },
    'h-amat-1761': t >= EN['h-amat-1761'] ? { en: EN['h-amat-1761'], foco: 1, barraHasta: mix(1761, 1776, tramo(t, EN['h-amat-1761'] + 0.3, 1.3, 'pesado')) } : {},
    'h-residencia-1762': t >= EN['h-residencia-1762'] ? { en: EN['h-residencia-1762'], foco: 1 - 0.45 * tramo(t, EN.amat, 0.6, 'natural') } : {},
  };
  const hayCursor = t >= EN['h-corregidor-1560'] + 0.5 && t < LEYENDA;

  const acusaron = EN.flecha_investigaciones + 1.9;
  const fJuicio = enFoco(t, [[EN.flecha_juicio, EN.amat - 0.9], [acusaron, CERCA - 0.3]]);
  const fInvest = enFoco(t, [[EN.flecha_investigaciones, CERCA - 0.3]]);
  const fSoborno = enFoco(t, [[EN.flecha_soborno, VUELVE + 60]]);
  const fReparto = enFoco(t, [[EN.flecha_reparto, VIAJE + 0.4]]);

  // --- Amat
  const kFoco = tramo(t, CERCA + 0.15, 0.8, 'pesado') * (1 - tramo(t, LEJOS, 0.8, 'pesado'));
  const zAmat = 26 + 120 * kFoco;
  const furioso = t >= EN.amat_furioso && t < SORPRESA;
  const kSale = furioso ? salida(t, EN.amat_furioso) : 0;
  const zBusto = zAmat + mix(40, 95, kSale);
  const hFoto = altoFoto(AMAT.ancho);
  const bajoVentana = AMAT.y - hFoto / 2 + AMAT.ancho * 0.06 + (AMAT.ancho * 0.88) / 0.8;
  const filtroFoco = kFoco > 0.01 ? `blur(${(3.2 * kFoco).toFixed(2)}px) brightness(${(1 - 0.3 * kFoco).toFixed(3)})` : undefined;
  const apagaFoco = kFoco * 0.55;

  // --- el cuervo en el corcho: posado, entra a la foto, SALE de ella con la moneda, viaja, llega
  const POSADO_X = PERCHA_A[0];
  const ENTRA = ZOOM + 0.05, SALE = VUELTA + 0.15, POSA = SALE + 1.25, DESPEGA = 19.45, ATERRIZA = VIAJE + VIAJE_DURA - 0.25;
  let pose: PoseCuervo = 'frente', cx = POSADO_X, cy = PERCHA_A[1], alturaC = 8, zC = 60, giroC = 0, opC = 1, altoC = 170, enChinche = true;
  if (t >= 5.9 && t < 6.9) pose = 'ladeado';
  if (t >= ENTRA && t < SALE) {
    // se mete en la foto: vuela hacia la ventana y se achica hasta perderse en ella
    const k = tramo(t, ENTRA, 0.85, 'natural');
    pose = Math.floor(frame / 5) % 2 === 0 ? 'vuela-arriba' : 'vuela-abajo';
    cx = mix(POSADO_X, VENTANA.x + 90, k); cy = mix(PERCHA_A[1] - 60, VENTANA.y - 20, k) - Math.sin(k * Math.PI) * 90; enChinche = false;
    altoC = mix(170, 60, k); opC = 1 - tramo(t, ENTRA + 0.6, 0.25, 'natural'); alturaC = 40; zC = mix(60, 26, k);
  }
  if (t >= SALE && t < POSA) {
    // sale del marco de la foto hacia el corcho, con la moneda: crece y se despega (z sube y vuelve a bajar al posarse)
    const k = tramo(t, SALE, POSA - SALE, 'natural');
    pose = 'vuela-moneda';
    cx = mix(VENTANA.x + 150, POSADO_X, k); cy = mix(VENTANA.y + 60, PERCHA_A[1] - 50, k) - Math.sin(k * Math.PI) * 90; enChinche = false;
    altoC = mix(70, 170, tramo(t, SALE, 0.6, 'ligero')); opC = tramo(t, SALE, 0.12, 'natural'); zC = 26 + 190 * Math.sin(k * Math.PI) + 34 * k; alturaC = 12 + 60 * Math.sin(k * Math.PI);
    giroC = mix(-14, 0, k);
  }
  if (t >= POSA && t < DESPEGA) { pose = 'moneda'; }
  const enVuelo = t >= DESPEGA && t < ATERRIZA;
  if (enVuelo) {
    const k = tramo(t, DESPEGA, 0.5, 'natural'), kb = tramo(t, ATERRIZA - 0.6, 0.6, 'pesado');
    pose = 'vuela-moneda';
    enChinche = false;
    cx = cam.x + mix(POSADO_X - 800, 760, k) + mix(0, PERCHA[0] - (6200 + 760), kb);
    cy = mix(PERCHA_A[1] - 50, 330, k) + Math.sin(t * 5.2) * 18 + mix(0, PERCHA[1] - 330 - 40, kb);
    alturaC = mix(8, 60, k) * (1 - kb * 0.8); giroC = Math.sin(t * 10.4) * 4; zC = 60 + 100 * k * (1 - kb);
  }
  if (t >= ATERRIZA) {
    cx = PERCHA[0]; cy = PERCHA[1]; enChinche = true;
    pose = t < ATERRIZA + 0.35 ? 'aterriza' : 'moneda';
    if (t >= EN.amat_furioso + 0.15 && t < EN.amat_furioso + 0.9) pose = 'alas';
    else if (t >= EN.amat_furioso + 0.9 && t < SORPRESA) pose = 'ladeado';
  }
  const salto = t >= EN.amat_furioso + 0.15 && t < EN.amat_furioso + 0.9 ? 14 * Math.sin(clamp((t - EN.amat_furioso - 0.15) / 0.75) * Math.PI) : 0;

  // --- el gato (escalón 2): se asoma por detrás de la foto de Holgado, ve la cifra y salta
  const GATO_X = HOLGADO.x + 6, GATO_W = 250, GATO_H = (250 * 426) / 540;
  const kAsoma = tramo(t, EN.flecha_soborno + 0.5, 0.7, 'natural') * (t < SORPRESA ? 1 : 0);
  const brinco = t >= EN.cifra_soborno + 0.3 ? 46 * Math.exp(-(t - EN.cifra_soborno - 0.3) * 5) * Math.abs(Math.sin((t - EN.cifra_soborno - 0.3) * 13)) + 26 : 0;

  const fotoDe = (src: string, pie: string, ancho: number) => <FotoExpediente src={src} origen={ORIGEN} recorte={RECORTE} ancho={ancho} pie={pie} />;
  const bando = (p: { papel: string }): Bando | null => bandoDe(p.papel);

  /** Campos de un acta escritos uno tras otro, a CPS letras por segundo (el siguiente empieza cuando termina el anterior). */
  const enCadena = (t0: number, valores: [string, string][]) => {
    let s = t0;
    return valores.map(([etiqueta, valor]) => { const c = { etiqueta, valor, en: s }; s += valor.length / CPS + 0.15; return c; });
  };
  const aAmat = enCadena(ACTAS + 0.4, [
    ['NOMBRE', nombreCorto(amat).toUpperCase()],
    ['CARGO Y AÑOS', cargoYAnos(amat).toUpperCase().replace('–', '-')],
    ['QUÉ HIZO', 'ACUSÓ A ULLOA DE LO MISMO QUE ULLOA HABÍA DENUNCIADO'],
    ['CUÁNTO', 'PEDÍA 10 000 PESOS DE SOBORNO, SEGÚN ULLOA'],
    ['FUENTE', 'QUIROZ, P. 88 Y N. 68'],
  ]);
  const aUlloa = enCadena(ACTA_2 + 0.7, [
    ['NOMBRE', 'ANTONIO DE ULLOA (1716-1795)'],
    ['CARGO Y AÑOS', 'GOBERNADOR DE HUANCAVELICA · 1758-1764'],
    ['QUÉ HIZO', 'SE NEGÓ A PAGAR EL SOBORNO DE 10 000 PESOS'],
    ['LO ACUSARON', 'HOLGADO Y AMAT, DE LO MISMO QUE ÉL DENUNCIÓ'],
    ['FUENTE', 'QUIROZ, PP. 84-90'],
  ]);

  return (
    <AbsoluteFill style={{ background: '#2a1c10' }}>
      <Mundo3D camara={cam}>
        {/* z = 0 · el corcho, los hilos y las flechas */}
        <Capa z={0} filtro={filtroFoco}>
          <CorchoSinFin vista={vista} manchas={1} />
          {enZonaA ? (
            <>
              <Hilo de={[xDeFecha(linea, '1560') + 232, 215]} a={[CORR.x - CORR.ancho / 2 + 6, CORR.y - 90]} en={EN['h-corregidor-1560'] + 0.5} color="#6b5332" t={t} />
              <Flecha de={[CORR.x + CORR.ancho / 2 + 30, CORR.y + 20]} a={[FOTO_REP.x - FOTO_REP.ancho / 2 - 22, FOTO_REP.y + 30]} tipo={rReparto.tipo} texto={rReparto.texto} ladoRotulo={1} en={EN.flecha_reparto} dura={0.8}
                curva={0.12} t={t} fps={FPS} opacidad={fReparto.opacidad} opacidadRotulo={fReparto.opacidadRotulo} />
            </>
          ) : null}
          {enZonaB ? (
            <>
              <Hilo de={[xDeFecha(linea, '1758') - 60, 262]} a={[ULLOA.x + 40, ULLOA.y - altoFoto(ULLOA.ancho) / 2 - 16]} en={-1} color="#6b5332" t={t} />
              <Hilo de={[X(1762) + 120, 412]} a={[HOLGADO.x - HOLGADO.ancho / 2 + 10, HOLGADO.y - 130]} en={EN['h-residencia-1762'] + 0.4} color="#6b5332" t={t} />
              <Flecha de={[HOLGADO.x - HOLGADO.ancho / 2 - 16, HOLGADO.y + 70]} a={[ULLOA.x + ULLOA.ancho / 2 + 26, ULLOA.y + 110]} tipo="denuncia" texto="LE ABRE JUICIO DE RESIDENCIA"
                en={EN.flecha_juicio} dura={0.85} curva={-0.19} ladoRotulo={-1} t={t} fps={FPS} opacidad={fJuicio.opacidad} opacidadRotulo={fJuicio.opacidadRotulo} />
              <Flecha de={[AMAT.x - AMAT.ancho / 2 - 24, AMAT.y - 40]} a={[ULLOA.x + ULLOA.ancho / 2 + 24, ULLOA.y - 70]} tipo={rInvest.tipo} en={EN.flecha_investigaciones} dura={0.9}
                curva={0.05} texto={rInvest.texto} ladoRotulo={1} t={t} fps={FPS} opacidad={fInvest.opacidad} opacidadRotulo={fInvest.opacidadRotulo} />
              <Flecha de={[ULLOA.x + ULLOA.ancho / 2 + 16, ULLOA.y + 30]} a={[AMAT.x - AMAT.ancho / 2 - 32, AMAT.y + 90]} tipo={rSoborno.tipo} estado="no_paso" en={EN.flecha_soborno} dura={1.1}
                curva={0.1} rotulos={[{ texto: `${rSoborno.texto} PESOS`, pos: 0.5, lado: -1, en: EN.cifra_soborno }]} t={t} fps={FPS} opacidad={fSoborno.opacidad} opacidadRotulo={fSoborno.opacidadRotulo} />
            </>
          ) : null}
        </Capa>

        {/* z = 10 · la cinta */}
        {enLeyenda ? null : (
          <Capa z={10} filtro={filtroFoco}>
            <RielMundo linea={linea} camara={cam} t={t} estados={estados} cursor={hayCursor ? cursor : null} tendida={tramo(t, 0.1, 1.3, 'pesado')} lado="abajo" />
          </Capa>
        )}

        {/* z = 26 · las piezas clavadas */}
        <Capa z={26} filtro={filtroFoco}>
          {enZonaA ? (
            <>
              <Pieza x={CORR.x} y={CORR.y} ancho={CORR.ancho} rot={-1.5} cae={cae('corregidores')} t={t} chinche={{ color: 'ocre', dx: 180, dy: -120, tam: 48 }}>
                <MarcoBando bando={bando(corr)} ancho={CORR.ancho} tam={28}>
                  <Cartulina nombre={nombreCorto(corr).toUpperCase()} cargo="autoridad del rey en una provincia" ancho={CORR.ancho} />
                </MarcoBando>
              </Pieza>
              <Pieza x={FOTO_REP.x} y={FOTO_REP.y} ancho={FOTO_REP.ancho} caja cae={cae('foto_reparto')} t={t} chinche={{ color: 'crema', dx: 0, dy: -186, tam: 44 }}>
                <div style={{ background: '#f3eee3', padding: '16px 16px 58px', position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)' }}>
                  <Escenario ancho={VENTANA.ancho} capas={capasDelReparto(t)} mirada={[mix(-250, 250, tramo(t, ZOOM, VUELTA + VUELTA_DURA - ZOOM, 'natural')), mix(14, -10, tramo(t, ZOOM, 5, 'natural'))]}
                    empuje={tramo(t, ZOOM + 0.6, VUELTA - ZOOM, 'natural')}>
                    <Tira x={70} y={186} ancla="izq" texto="REPARTO = VENTA FORZADA DE MERCANCÍAS Y MULAS" tam={36} k={dentro} />
                    <Tira x={1440} y={330} rot={1.2} texto="«a precios exorbitantes»" sub="QUIROZ, P. 68" tam={40} k={tramo(t, EN.esc_cita, 0.3, 'tenso') * (1 - tramo(t, VUELTA, 0.45, 'natural'))} />
                  </Escenario>
                  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 11, textAlign: 'center', fontFamily: fuente.maquina, fontSize: 34, color: TINTA, lineHeight: 1 }}>EL REPARTO</div>
                </div>
              </Pieza>
            </>
          ) : null}
          {enZonaB ? (
            <>
              <Pieza x={ULLOA.x} y={ULLOA.y} ancho={ULLOA.ancho} rot={-1.5} t={t} chinche={chinche(ULLOA.ancho, -1)}>
                <MarcoBando bando={bando(ulloa)} ancho={ULLOA.ancho} tam={25}>{fotoDe(`${RT}medallon-ulloa.png`, 'ULLOA', ULLOA.ancho)}</MarcoBando>
              </Pieza>
              <Pieza x={HOLGADO.x} y={HOLGADO.y} ancho={HOLGADO.ancho} rot={2} cae={cae('holgado')} t={t} chinche={chinche(HOLGADO.ancho, 1, 'negra')}>
                <MarcoBando bando={bando(holgado)} ancho={HOLGADO.ancho}>
                  {fotoDe('videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-juez.png', 'HOLGADO', HOLGADO.ancho)}
                </MarcoBando>
              </Pieza>
            </>
          ) : null}
          {enLeyenda ? (
            <>
              <Tira x={LEY.x} y={LEY.y - 380} texto="DOS BANDOS, DOS COLORES" tam={48} rot={-0.6} />
              {([
                { dx: -530, b: bando(amat), src: `${RT}medallon-amat.png`, pie: 'AMAT', nota: 'el libro le atribuye el abuso' },
                { dx: 0, b: bando(ulloa), src: `${RT}medallon-ulloa.png`, pie: 'ULLOA', nota: 'denunció o intentó frenarlo' },
                { dx: 530, b: 'doble' as Bando, src: `${RT}medallon-la-fuente-1825.png`, pie: 'LA FUENTE · EP. 2', nota: 'hizo las dos cosas' },
              ]).map((f, i) => (
                <div key={f.pie}>
                  <Pieza x={LEY.x + f.dx} y={LEY.y - 10} ancho={270} rot={[-2, 1.5, -1][i]} cae={LEYENDA + 0.5 + i * 0.22} t={t} chinche={{ color: 'crema', dx: i === 1 ? -82 : 82, dy: -altoFoto(270) / 2 + 12, tam: 42 }}>
                    <MarcoBando bando={f.b} ancho={270} tam={26}>{fotoDe(f.src, f.pie, 270)}</MarcoBando>
                  </Pieza>
                  <Tira x={LEY.x + f.dx} y={LEY.y + 318} texto={f.nota} tam={28} rot={[1, -1, 1][i]} k={tramo(t, LEYENDA + 0.75 + i * 0.22, 0.25, 'tenso')} />
                </div>
              ))}
              <Tira x={LEY.x + 530} y={LEY.y + 392} texto="marco partido" sub={fuenteP.fuentes.slice(0, 2).join('; ').replace(/Q, /g, 'Quiroz, ')} tam={30} rot={0.6} k={tramo(t, LEYENDA + 1.4, 0.25, 'tenso')} />
            </>
          ) : null}
        </Capa>

        {/* z = 90–190 · el mundo de cada hito, en recortes que levitan (cada uno entra con o después de su hito) */}
        {enZonaA ? (
          <>
            <Mundo id="casa" src={`${REC}casa-corregidor.png`} x={345} y={545} ancho={300} z={100} rot={-2} en={EN.corregidores + 0.55} t={t} desde={[-160, 60]} />
            <Mundo id="vara" src={`${REC}vara-corregidor.png`} x={590} y={520} ancho={46} z={180} rot={-7} en={EN.corregidores + 0.85} t={t} desde={[0, 220]} />
          </>
        ) : null}
        {enViaje ? (
          <>
            <Mundo id="llave" src={`${REC}llave-caja-real.png`} x={X(1633) + 60} y={470} ancho={330} z={150} rot={-8} en={-1} t={t} />
            <Mundo id="pluma49" src={`${REC}pluma-tintero.png`} x={X(1749) - 40} y={640} ancho={170} z={130} rot={5} en={-1} t={t} />
          </>
        ) : null}
        {enZonaB ? (
          <>
            <Mundo id="horno" src={`${REC}horno-azogue.png`} x={5020} y={540} ancho={290} z={90} rot={-2} en={-1} t={t} apaga={apagaFoco} />
            <Mundo id="bocamina" src={`${REC}bocamina.png`} x={5290} y={820} ancho={280} z={130} rot={2} en={-1} t={t} apaga={apagaFoco} />
            <Mundo id="frasco" src={`${REC}frasco-azogue.png`} x={5330} y={470} ancho={190} z={190} rot={-5} en={-1} t={t} apaga={apagaFoco} />
            <Mundo id="pluma62" src={`${REC}pluma-tintero.png`} x={HOLGADO.x + 210} y={HOLGADO.y + 30} ancho={140} z={150} rot={6} en={EN['h-residencia-1762'] + 0.35} t={t} desde={[120, -100]} apaga={apagaFoco} />
            <Mundo id="lacre" src={`${REC}sello-lacre.png`} x={AMAT.x + 255} y={AMAT.y - 150} ancho={140} z={170} rot={-8} en={EN['h-amat-1761'] + 0.5} t={t} desde={[140, -120]} apaga={apagaFoco} />
            <Mundo id="bolsa" src={`${REC}bolsa-monedas.png`} x={ULLOA.x + 330} y={ULLOA.y + 250} ancho={170} z={170} rot={7} en={EN.flecha_soborno + 0.25} t={t} desde={[0, 160]} />
          </>
        ) : null}

        {/* el gato se asoma por detrás de la foto de Holgado (capa más baja que las piezas: la foto lo tapa) */}
        {enZonaB && kAsoma > 0 ? (
          <Capa z={18}>
            <Img src={compartido('imagenes/expediente/mascotas/gato/gato-asomado.png')} style={{ position: 'absolute', left: GATO_X - GATO_W / 2, top: HOLGADO.y - altoFoto(HOLGADO.ancho) / 2 + 20 - GATO_H * 0.74 * kAsoma - brinco, width: GATO_W, height: GATO_H,
              transform: `rotate(${4 - brinco * 0.1}deg)` }} />
          </Capa>
        ) : null}

        {/* Amat, en su capa */}
        {enZonaB && t >= EN.amat ? (
          <>
            {kFoco > 0.02 ? (
              <Capa z={0}>
                <div style={{ position: 'absolute', left: AMAT.x - AMAT.ancho / 2 + zAmat * 0.3, top: AMAT.y - hFoto / 2 + zAmat * 0.52, width: AMAT.ancho, height: hFoto,
                  background: 'rgba(0,0,0,.5)', filter: `blur(${6 + zAmat * 0.16}px)`, opacity: 0.75 * kFoco, transform: 'rotate(2deg)' }} />
              </Capa>
            ) : null}
            <Capa z={zAmat}>
              <Pieza x={AMAT.x} y={AMAT.y} ancho={AMAT.ancho} rot={1.5} cae={cae('amat')} t={t} chinche={chinche(AMAT.ancho, 1, 'negra')}>
                <MarcoBando bando={bando(amat)} ancho={AMAT.ancho} tam={25}>
                  <FotoExpediente src={`${RT}medallon-amat.png`} origen={ORIGEN} recorte={RECORTE} ancho={AMAT.ancho} pie="AMAT">
                    {kSale > 0 ? <div style={{ position: 'absolute', left: AMAT.ancho * 0.06, top: AMAT.ancho * 0.06, width: AMAT.ancho * 0.88, height: (AMAT.ancho * 0.88) / 0.8, background: '#3a2a1c', opacity: clamp(kSale * 3) * 0.92 }} /> : null}
                    {t >= VUELVE ? (
                      <>
                        {/* la cadena cuelga del cuello hacia abajo: la boca queda a la vista */}
                        <Exageracion t={t} en={EN.utileria} nivel={3} lentes={1} padre={AMAT.ancho} ojos={[0.5, 0.36]} cuello={[0.5, 0.2]} />
                        <Utileria t={t} en={EN.utileria + 0.75} paso={0.22} padre={AMAT.ancho} piezas={[
                          { cual: 'gorra', x: 0.5, y: 0.085, ancho: 0.6, rot: -6 },
                          { cual: 'reloj-oro', x: -0.02, y: 0.62, ancho: 0.25, rot: -14 },
                          { cual: 'fajo-billetes', x: 1.02, y: 0.66, ancho: 0.32, rot: 12 },
                        ]} />
                      </>
                    ) : null}
                  </FotoExpediente>
                </MarcoBando>
              </Pieza>
            </Capa>
            <Capa z={zBusto}>
              <FueraDeMarco src={`${EXP}expresiones/amat-furioso.png`} px={[1775, 2227]} x={AMAT.x + 3} y={bajoVentana} ancho={315} k={kSale} t={t} en={EN.amat_furioso} giro={2} altura={70} />
              {furioso ? (
                <div style={{ position: 'absolute', left: AMAT.x + AMAT.ancho / 2 + 46, top: AMAT.y + 96, opacity: tramo(t, EN.amat_furioso + 0.35, 0.25, 'natural'), transform: 'rotate(-2deg)',
                  background: '#f1eadb', color: TINTA, fontFamily: fuente.maquina, fontSize: 24, lineHeight: 1.25, letterSpacing: '0.08em', padding: '7px 13px 5px', boxShadow: `inset 0 0 0 1px ${TINTA}55, ${sombraCaja(3)}`, whiteSpace: 'nowrap' }}>
                  RECREACIÓN<br />SEGÚN ULLOA
                </div>
              ) : null}
            </Capa>
          </>
        ) : null}

        {/* el cuervo: en su capa, más alta cuando vuela */}
        {enLeyenda || (t >= ENTRA + 0.85 && t < SALE) ? null : (
          <Capa z={zC}>
            <Cuervo pose={pose} x={cx} y={cy} alto={altoC} giro={giroC} altura={alturaC} opacidad={opC} salto={salto} enChinche={enChinche && pose !== 'aterriza' && !pose.startsWith('vuela')} />
          </Capa>
        )}
      </Mundo3D>

      <LuzTablero />
      <RielCuadro linea={linea} arriba cursor={anoDeX(linea, cam.x)} k={dentro} rotulo={cam.x < 1900 ? 'DÉCADA DE 1560' : undefined} />

      {/* dos expedientes: menos campos, letra grande, a máquina a la velocidad de lectura */}
      {t >= ACTAS && t < LEYENDA ? (
        <AbsoluteFill>
          <Acta t={t} entra={ACTAS - 1} cps={CPS} bando={bando(amat)} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 1 · LA PLATA Y EL MERCURIO"
            foto={{ src: `${RT}medallon-amat.png`, origen: ORIGEN, recorte: RECORTE, ancho: 300, estilo: 'clip' }}
            nombre={aAmat[0]} cargo={aAmat[1]} filas={aAmat.slice(2)} />
          {t >= ACTA_2 ? (
            <Acta t={t} entra={ACTA_2} cps={CPS} bando={bando(ulloa)} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 1 · LA PLATA Y EL MERCURIO"
              foto={{ src: `${RT}medallon-ulloa.png`, origen: ORIGEN, recorte: RECORTE, ancho: 300, estilo: 'clip' }}
              nombre={aUlloa[0]} cargo={aUlloa[1]} filas={aUlloa.slice(2)}
              sello={{ ...selloContinua(2), en: aUlloa[4].en + aUlloa[4].valor.length / CPS + 0.3 }} />
          ) : null}
        </AbsoluteFill>
      ) : null}

      <Sorpresa t={t} en={SORPRESA} dura={SORPRESA_DURA} />
      <CruzaYTapa t={t} en={CRUCE} dura={CRUCE_DURA}><CarpetaQueCruza /></CruzaYTapa>

      <Voz />
      {['corregidores', 'foto_reparto', 'holgado', 'amat'].map((id) => <Sfx key={id} nombre="carta" en={cae(id)} fps={FPS} volumen={0.4} />)}
      {['flecha_reparto', 'flecha_juicio', 'flecha_investigaciones', 'flecha_soborno'].map((id) => <Sfx key={id} nombre="pluma" en={EN[id]} fps={FPS} volumen={0.3} dura={0.9} />)}
      {['h-corregidor-1560', 'h-residencia-1762', 'h-amat-1761'].map((id) => <Sfx key={id} nombre="hoja" en={EN[id] + 0.25} fps={FPS} volumen={0.3} />)}
      <Sfx nombre="hoja" en={EN.corregidores + 0.95} fps={FPS} volumen={0.22} />
      <Sfx nombre="saco" en={EN.esc_mesa + 0.65} fps={FPS} volumen={0.35} />
      <Sfx nombre="tic" en={PICOTEA + 0.1} fps={FPS} volumen={0.35} />
      <Sfx nombre="tic" en={PICOTEA + 0.45} fps={FPS} volumen={0.35} />
      <Sfx nombre="monedas" en={TIENE} fps={FPS} volumen={0.22} dura={0.6} />
      {TICS.map((s, i) => <Sfx key={`tic${i}`} nombre="tic" en={s} fps={FPS} volumen={0.4} />)}
      <Sfx nombre="soplo" en={SALE} fps={FPS} volumen={0.3} />
      <Sfx nombre="soplo" en={DESPEGA} fps={FPS} volumen={0.3} />
      <Sfx nombre="golpe" en={EN.amat_furioso} fps={FPS} volumen={0.45} />
      <Sfx nombre="golpe" en={SORPRESA} fps={FPS} volumen={0.5} />
      <Sfx nombre="monedas" en={EN.utileria + 1.2} fps={FPS} volumen={0.3} dura={1.2} />
      <Sfx nombre="carpeta" en={CRUCE + 0.25} fps={FPS} volumen={0.5} />
      <Sfx nombre="carpeta" en={ACTA_2 + 0.4} fps={FPS} volumen={0.45} />
      <Sfx nombre="sello" en={aUlloa[4].en + aUlloa[4].valor.length / CPS + 0.3} fps={FPS} volumen={0.5} />
    </AbsoluteFill>
  );
};
