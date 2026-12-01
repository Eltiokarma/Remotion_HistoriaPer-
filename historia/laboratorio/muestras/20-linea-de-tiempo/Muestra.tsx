import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Acta, selloContinua } from '../../../src/components/expediente/Acta';
import { MarcoBando, bandoDe, type Bando } from '../../../src/components/expediente/Bandos';
import { camara3D, Capa, LuzTablero, Mundo3D, vaYVuelve, vistaDe, type Camara, type Toma3D } from '../../../src/components/expediente/Camara3D';
import { Cartulina, Hilo, Pieza, TINTA } from '../../../src/components/expediente/Corcho';
import { CorchoSinFin } from '../../../src/components/expediente/CorchoSinFin';
import { Cuervo, Galleta, type PoseCuervo } from '../../../src/components/expediente/Cuervo';
import { Escenario, type CapaEscenario } from '../../../src/components/expediente/Escenario';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { enFoco } from '../../../src/components/expediente/Foco';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { anoDeX, esquemaLinea, RielCuadro, RielMundo, xDeAno, xDeFecha, type EstadoHito } from '../../../src/components/expediente/Linea';
import { Exageracion } from '../../../src/components/expediente/Recorte';
import { Sorpresa } from '../../../src/components/expediente/Sorpresa';
import { sombraCaja } from '../../../src/components/expediente/sombras';
import { CarpetaQueCruza, CruzaYTapa, mitadDeCruce, tomaAVentana } from '../../../src/components/expediente/Transiciones';
import { FueraDeMarco, salida, Utileria } from '../../../src/components/expediente/Utileria';
import { asienta, clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, nombreCorto, persona, relacion } from '../18-expediente/datos';
import lineaJson from './linea.json';
import tiempos from './tiempos.json';

/**
 * Muestra 20 · la línea de tiempo (DIRECCION_EXPEDIENTE §17 y §18, paso 2a). Un tramo real del Ep. 1, con su voz ya grabada
 * (s04 y s06 de `005-la-plata-y-el-mercurio`): el corregidor y el reparto (década de 1560) y, dos siglos después, Holgado y
 * Amat contra Ulloa (1761-1764). Todo dato sale de `linea.json` (fechas), de `expediente/reparto.json` (personas y
 * relaciones) y de `tiempos.json` (cuándo lo dice la voz; lo escribe `construir.py`, que falla si algo entra antes).
 *
 *   0,0– 8,9  corcho, década de 1560: cae LOS CORREGIDORES con «el corregidor»; con «el reparto», su foto y la flecha
 *   8,9–13,7  TRANSICIÓN 1 · zoom a la foto, que cobra vida: escenario de capas con paralaje; riel de cuadro al pie
 *  13,7–19,5  vuelta al corcho (solemne); con «década de 1560» cuelga el hito y arranca la barra del cargo.
 *             Mascotas, escalón 1: el cuervo se roba una galleta
 *  19,6–24,1  TRANSICIÓN 2 · viaje por el riel, de 1560 a 1761: el tablero se inclina, el corredor cuenta los años,
 *             pasan los hitos ya vistos, la barra del cargo sigue y el cuervo va delante
 *  24,3–40,3  corcho, 1758-1764: Holgado, el juicio, Amat y su barra; solo la flecha de la que se habla está encendida
 *  40,3–44,3  cambio de foco: la foto de Amat sube hacia la cámara y el tablero se desenfoca; con «furioso», Amat sale del marco
 *  44,3–47,6  el soborno que Ulloa no pagó (flecha punteada) y la cifra
 *  47,6–48,8  mascotas, escalón 2: la sorpresa del gato sobre ocre
 *  48,8–53,0  vuelta al plano abierto (la cifra se termina de leer); con «el premio del virrey», a Amat: utilería
 *  53,0–54,0  TRANSICIÓN 3 · un objeto que cruza y tapa (la carpeta)
 *  53,5–60,2  dos expedientes abiertos: el del investigado (almagre) y el del denunciante (añil)
 *  60,2–62,5  corte: los dos bandos y el marco partido
 */
export const TOTAL_20 = 1875;

const linea = esquemaLinea.parse(lineaJson);
const EN = tiempos.en as Record<string, number>;
/** `Pieza` empieza a caer 0,42 s antes de `cae`: para que nada se vea antes de su ancla, cae = entrada + 0,42. */
const cae = (id: string) => EN[id] + 0.42;
const X = (ano: number) => xDeAno(linea, ano);

const RT = 'videos/003-la-deuda-defraudada/imagenes/retratos/';
const EXP = 'compartido/imagenes/expediente/';
const VOZ = 'videos/005-la-plata-y-el-mercurio/voz/';
const RECORTE = { cx: 0.5, cy: 0.42, ancho: 0.5 };
const ORIGEN: [number, number] = [2048, 2048];

// --- tiempos de dirección (los de la voz vienen de tiempos.json) -------------------------------------------------
const ZOOM = 8.95, ZOOM_DURA = 1.35, VUELTA = 13.7, VUELTA_DURA = 1.5;
const VIAJE = 19.6, VIAJE_DURA = 4.5;
const CERCA = 40.3; // «Según Ulloa…»: la cámara va a Amat
const LEJOS = 44.25; // «…el soborno»: se abre para ver a los dos
const SORPRESA = 47.6, SORPRESA_DURA = 1.2;
const VUELVE = SORPRESA + SORPRESA_DURA;
const PREMIO = 50.2; // «…así se cobraba el premio del virrey»: la cámara va a Amat antes de que caiga la utilería
const CRUCE = 53.0, CRUCE_DURA = 1.0;
const ACTAS = mitadDeCruce(CRUCE, CRUCE_DURA);
const ACTA_2 = 56.9;
const LEYENDA = 60.2;

// --- el mundo -----------------------------------------------------------------------------------------------------
const CORR = { x: 860, y: 352, ancho: 370 };
const FOTO_REP = { x: 1250, y: -312, ancho: 452 };
const VENTANA = { x: FOTO_REP.x, y: FOTO_REP.y - 19, ancho: 420 }; // la ventana de la foto (el escenario)
const ULLOA = { x: xDeFecha(linea, '1758') + 215, y: 391, ancho: 205 };
const AMAT = { x: X(1761), y: -379, ancho: 205 };
const HOLGADO = { x: X(1762) + 330, y: 400, ancho: 180 };
const ZONA_B = { x: 6330, y: -12, escala: 0.94 };
/** Alto de una instantánea con pie, de `ancho` px (como `FotoExpediente`). */
const altoFoto = (ancho: number) => (ancho * 0.88) / 0.8 + ancho * 0.26;
/** La chinche va en la esquina de arriba que deja libre la pestaña del bando. */
const chinche = (ancho: number, lado: -1 | 1, color: 'crema' | 'negra' = 'crema') => ({ color, dx: lado * ancho * 0.3, dy: -altoFoto(ancho) / 2 + 12, tam: 38 });
const LEY = { x: 9600, y: -1500 }; // un rincón limpio del corcho sin fin, para la leyenda

const TOMAS: Toma3D[] = [
  tomaAVentana(VENTANA, ZOOM, ZOOM_DURA),
  { en: VUELTA, dura: VUELTA_DURA, x: 900, y: -10, escala: 1, peso: 'solemne' },
  { en: VIAJE, dura: VIAJE_DURA, x: ZONA_B.x, y: ZONA_B.y, escala: ZONA_B.escala, peso: 'solemne', anticipa: 0.012 },
  { en: CERCA, dura: 1.0, x: AMAT.x - 20, y: AMAT.y - 14, escala: 1.9, fugaX: -170, fugaY: 60, peso: 'pesado' },
  { en: LEJOS, dura: 1.0, x: ZONA_B.x - 30, y: ZONA_B.y, escala: ZONA_B.escala, fugaX: 0, fugaY: 0, peso: 'pesado' },
  // después de la sorpresa (corte) se vuelve al mismo plano abierto: la cifra se termina de leer; con «el premio», a Amat
  { en: PREMIO, dura: 0.85, x: AMAT.x + 6, y: AMAT.y + 20, escala: 1.7, peso: 'pesado' },
  // la leyenda: corte seco a otro lugar del tablero
  { en: LEYENDA - 0.02, dura: 0.02, x: LEY.x, y: LEY.y, escala: 1, peso: 'natural' },
];

const camaraEn = (t: number): Camara => {
  const c = camara3D(t, { x: 900, y: -10, escala: 1 }, TOMAS);
  // el viaje inclina el tablero hacia donde va y corre el punto de fuga: se mira «riel abajo»
  const k = vaYVuelve(t, VIAJE, VIAJE_DURA, 0.3, 0.45);
  c.giroY += 17 * k; c.fugaX += 420 * k; c.giroX += 2 * k;
  return c;
};

/** Año donde está el corredor de la cinta: sigue a la cámara (un poco atrás al salir, un poco adelante al llegar). */
const cursorEn = (t: number, c: Camara): number => anoDeX(linea, c.x + mix(-420, 190, tramo(t, VIAJE, VIAJE_DURA, 'solemne')));

/** Segundos en que el corredor cruza cada marca del viaje (para el tic): se saca de la misma función de cámara. */
const TICS: number[] = (() => {
  const marcas = [1600, 1633, 1650, 1700, 1749, 1758];
  const out: number[] = [];
  let previo = cursorEn(VIAJE, camaraEn(VIAJE));
  for (let f = Math.round(VIAJE * FPS) + 1; f <= Math.round((VIAJE + VIAJE_DURA) * FPS); f++) {
    const a = cursorEn(f / FPS, camaraEn(f / FPS));
    for (const m of marcas) if (previo < m && a >= m) out.push(f / FPS);
    previo = a;
  }
  return out;
})();

// --- piezas chicas ------------------------------------------------------------------------------------------------

/** Tira de papel a máquina, en px del padre. El ancho sale del texto (monoespaciada): no puede salirse de su papel. */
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

// --- el escenario del reparto --------------------------------------------------------------------------------------

const MULAS = [
  { id: 'mula-telas', destino: 1330, y: 566, ancho: 330, p: 0.5 },
  { id: 'mula-cajones', destino: 900, y: 590, ancho: 350, p: 0.56 },
  { id: 'mula-sacos', destino: 450, y: 612, ancho: 372, p: 0.62 },
];

const capasDelReparto = (t: number): CapaEscenario[] => {
  const capas: CapaEscenario[] = [
    { id: 'fondo', src: `${EXP}escenarios/reparto/fondo-pueblo.jpg`, x: 960, y: 520, ancho: 2620, profundidad: 0, origen: '50% 50%' },
  ];
  MULAS.forEach((m, i) => {
    const en = EN.esc_mulas + i * 0.4;
    const k = tramo(t, en, 2.3, 'natural');
    if (k <= 0) return;
    const x = mix(-320 - i * 60, m.destino, k);
    // caminan: suben y bajan en arco y se mecen; al llegar se asientan (acción continuada)
    const paso = (x / 62) * Math.PI;
    const anda = 1 - tramo(t, en + 2.0, 0.5, 'natural');
    capas.push({ id: m.id, src: `${EXP}escenarios/reparto/${m.id}.png`, x, y: m.y - Math.abs(Math.sin(paso)) * 7 * anda, ancho: m.ancho, profundidad: m.p,
      giro: Math.sin(paso) * 1.3 * anda + asienta(t, en + 2.3, 1.2, 12, 6), sombra: { ancho: m.ancho * 0.8, dy: m.ancho * 0.44, alfa: 0.5 } });
  });
  const kM = tramo(t, EN.esc_mesa, 0.7, 'pesado');
  if (kM > 0) {
    capas.push({ id: 'mesa', src: `${EXP}escenarios/reparto/mesa-mercancias.png`, x: 1040, y: mix(1560, 1040, kM) + asienta(t, EN.esc_mesa + 0.7, 9, 14, 7), ancho: 1560, profundidad: 1, origen: '50% 50%' });
  }
  return capas;
};

// --- la muestra ---------------------------------------------------------------------------------------------------

export const MuestraLineaDeTiempo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cam = camaraEn(t);
  const vista = vistaDe(cam);
  const corr = persona('corregidores'), ulloa = persona('ulloa'), amat = persona('amat'), holgado = persona('holgado'), fuenteP = persona('la_fuente');
  const rReparto = relacion('corregidores', 'indios_tributarios', 'flujo');
  const rInvest = relacion('amat', 'ulloa', 'denuncia');
  const rSoborno = relacion('ulloa', 'amat', 'dinero');

  const enZonaA = cam.x < 3200, enZonaB = cam.x > 4300 && cam.y > -900, enLeyenda = t >= LEYENDA;
  const dentro = tramo(t, ZOOM + ZOOM_DURA * 0.55, 0.5, 'natural') * (1 - tramo(t, VUELTA, 0.45, 'natural'));

  // --- línea: qué hitos están y cuánto de cada barra
  const kViaje = tramo(t, VIAJE, VIAJE_DURA, 'solemne');
  const cursor = cursorEn(t, cam);
  const pasa = (ano: number) => clamp(1 - Math.abs(cursor - ano) / 22); // se enciende al pasar el corredor
  const estados: Record<string, EstadoHito> = {
    'h-corregidor-1560': t >= EN['h-corregidor-1560'] ? {
      en: EN['h-corregidor-1560'], foco: 1 - 0.5 * kViaje,
      barraHasta: mix(1560, anoDeX(linea, cam.x + 1500), tramo(t, EN['h-corregidor-1560'] + 0.45, 1.5, 'pesado')),
    } : {},
    'h-venta-1633': { en: -1, foco: pasa(1633) },
    'h-informe-1749': { en: -1, foco: pasa(1749) },
    'h-ulloa-1758': { en: -1, foco: 1 },
    'h-amat-1761': t >= EN['h-amat-1761'] ? { en: EN['h-amat-1761'], foco: 1, barraHasta: mix(1761, 1776, tramo(t, EN['h-amat-1761'] + 0.3, 1.3, 'pesado')) } : {},
    'h-residencia-1762': t >= EN['h-residencia-1762'] ? { en: EN['h-residencia-1762'], foco: 1 - 0.45 * tramo(t, EN.amat, 0.6, 'natural') } : {},
  };
  const hayCursor = t >= EN['h-corregidor-1560'] + 0.5 && t < LEYENDA;

  // --- foco de las flechas (zona encendida): solo la relación de la que se habla
  const acusaron = EN.flecha_investigaciones + 1.9; // «…y lo acusaron de los mismos delitos»: los dos acusadores a la vez
  const fJuicio = enFoco(t, [[EN.flecha_juicio, EN.amat - 0.3], [acusaron, CERCA - 0.3]]);
  const fInvest = enFoco(t, [[EN.flecha_investigaciones, CERCA - 0.3]]);
  const fSoborno = enFoco(t, [[EN.flecha_soborno, VUELVE + 60]]);
  const fReparto = enFoco(t, [[EN.flecha_reparto, VIAJE + 0.4]]);

  // --- Amat: sube hacia la cámara, cambia de cara y sale del marco
  const kFoco = tramo(t, CERCA + 0.15, 0.8, 'pesado') * (1 - tramo(t, LEJOS, 0.8, 'pesado'));
  const zAmat = 120 * kFoco;
  const furioso = t >= EN.amat_furioso && t < SORPRESA;
  const kSale = furioso ? salida(t, EN.amat_furioso) : 0;
  const zBusto = zAmat + mix(40, 95, kSale);
  const hFoto = altoFoto(AMAT.ancho);
  const bajoVentana = AMAT.y - hFoto / 2 + AMAT.ancho * 0.06 + (AMAT.ancho * 0.88) / 0.8;
  const conUtileria = t >= VUELVE;

  // --- el cuervo: escalón 1, se roba una galleta y se la lleva por el riel
  const GALLETA_X = 1752, POSADO_X = 1650, LLEGA_X = X(1764) + 60, TAPA = -43;
  const ROBA = 18.35, DESPEGA = 19.45, ATERRIZA = VIAJE + VIAJE_DURA - 0.25;
  let pose: PoseCuervo = 'frente', cx = POSADO_X, cy = TAPA + 4, alturaC = 8, voltea = false, giroC = 0, galleta: [number, number] | null = [GALLETA_X, TAPA - 15];
  const enVuelo = t >= DESPEGA && t < ATERRIZA;
  if (t >= 17.5 && t < ROBA) { pose = 'ladeado'; }
  if (t >= ROBA && t < DESPEGA) {
    const k = tramo(t, ROBA, 0.35, 'ligero');
    pose = t < ROBA + 0.4 ? 'perfil' : 'galleta';
    cx = mix(POSADO_X, GALLETA_X - 52, k); cy = TAPA + 4 - Math.sin(k * Math.PI) * 26;
    if (t >= ROBA + 0.4) galleta = null;
  }
  if (enVuelo) {
    const k = tramo(t, DESPEGA, 0.5, 'natural'), kb = tramo(t, ATERRIZA - 0.6, 0.6, 'pesado');
    pose = Math.floor(frame / 5) % 2 === 0 ? 'vuela-arriba' : 'vuela-abajo';
    cx = cam.x + mix(GALLETA_X - 52 - 900, 790, k) + mix(0, LLEGA_X - (ZONA_B.x + 790), kb);
    cy = mix(TAPA, -235, k) + Math.sin(t * 5.2) * 16 + mix(0, 205, kb);
    alturaC = mix(8, 60, k) * (1 - kb * 0.8); giroC = mix(-10, 0, k);
    // la galleta va en el pico (medido en cada pose de vuelo)
    galleta = pose === 'vuela-arriba' ? [cx + 86, cy - 50] : [cx + 40, cy - 84];
  }
  if (t >= ATERRIZA) {
    // cuando la barra de Amat llega a sus patas, lo levanta: queda parado sobre ella
    const sube = 34 * tramo(t, EN['h-amat-1761'] + 1.05, 0.2, 'natural');
    cx = LLEGA_X; cy = TAPA + 4 - sube; galleta = [LLEGA_X + 84, TAPA - 15 - sube + Math.min(0, -60 * (1 - tramo(t, ATERRIZA + 0.45, 0.28, 'tenso')))];
    pose = t < ATERRIZA + 0.35 ? 'aterriza' : t < ATERRIZA + 1.1 ? 'suelta-galleta' : 'frente';
    if (t < ATERRIZA + 0.5) galleta = null;
    // Amat grita: el cuervo abre las alas y después lo mira de lado
    if (t >= EN.amat_furioso + 0.15 && t < EN.amat_furioso + 0.9) pose = 'alas';
    else if (t >= EN.amat_furioso + 0.9 && t < SORPRESA) pose = 'ladeado';
  }
  const cuervo = (
    <>
      {galleta ? <Galleta x={galleta[0]} y={galleta[1]} d={34} rot={12} /> : null}
      <Cuervo pose={pose} x={cx} y={cy} alto={150} voltea={voltea} giro={giroC} altura={alturaC}
        salto={t >= EN.amat_furioso + 0.15 && t < EN.amat_furioso + 0.9 ? 14 * Math.sin(clamp((t - EN.amat_furioso - 0.15) / 0.75) * Math.PI) : 0} />
    </>
  );

  const fotoDe = (id: string, src: string, pie: string, ancho: number) => (
    <FotoExpediente src={src} origen={ORIGEN} recorte={RECORTE} ancho={ancho} pie={pie} />
  );
  const bando = (p: { papel: string }): Bando | null => bandoDe(p.papel);

  // --- actas (los textos son los del A3 del Ep. 1, ya pasados por el escribano; solo lo dicho hasta este punto de la voz)
  const campos = (t0: number, valores: [string, string][]) => valores.map(([etiqueta, valor], i) => ({ etiqueta, valor, en: t0 + i * 0.2 }));

  return (
    <AbsoluteFill style={{ background: '#2a1c10' }}>
      <Mundo3D camara={cam}>
        {/* el tablero: una sola capa plana (z = 0). El cambio de foco la desenfoca y la oscurece entera */}
        <Capa z={0} filtro={kFoco > 0.01 ? `blur(${(3.2 * kFoco).toFixed(2)}px) brightness(${(1 - 0.3 * kFoco).toFixed(3)})` : undefined}>
          <CorchoSinFin vista={vista} />
          {enLeyenda ? null : <RielMundo linea={linea} camara={cam} t={t} estados={estados} cursor={hayCursor ? cursor : null} tendida={tramo(t, 0.1, 1.3, 'pesado')} />}

          {/* --- zona de 1560: el corregidor y el reparto --- */}
          {enZonaA ? (
            <>
              <Hilo de={[xDeFecha(linea, '1560') + 250, 228]} a={[CORR.x - CORR.ancho / 2 + 10, CORR.y - 40]} en={EN['h-corregidor-1560'] + 0.5} color="#6b5332" t={t} />
              <Pieza x={CORR.x} y={CORR.y} ancho={CORR.ancho} rot={-1.5} cae={cae('corregidores')} t={t} chinche={{ color: 'ocre', dx: 150, dy: -96, tam: 44 }}>
                <MarcoBando bando={bando(corr)} ancho={CORR.ancho} tam={24}>
                  <Cartulina nombre={nombreCorto(corr).toUpperCase()} cargo="autoridad del rey en una provincia" ancho={CORR.ancho} />
                </MarcoBando>
              </Pieza>
              <Pieza x={FOTO_REP.x} y={FOTO_REP.y} ancho={FOTO_REP.ancho} caja cae={cae('foto_reparto')} t={t} chinche={{ color: 'crema', dx: 0, dy: -140, tam: 40 }}>
                <div style={{ background: '#f3eee3', padding: '16px 16px 54px', position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)' }}>
                  <Escenario ancho={VENTANA.ancho} capas={capasDelReparto(t)} mirada={[mix(-130, 130, tramo(t, ZOOM, VUELTA + VUELTA_DURA - ZOOM, 'natural')), 0]}
                    empuje={tramo(t, ZOOM + 0.6, VUELTA - ZOOM, 'natural')}>
                    <Tira x={70} y={96} ancla="izq" texto="REPARTO = VENTA FORZADA DE MERCANCÍAS Y MULAS" tam={36} k={dentro} />
                    <Tira x={1440} y={236} rot={1.2} texto="«a precios exorbitantes»" sub="QUIROZ, P. 68" tam={40}
                      k={tramo(t, EN.esc_cita, 0.3, 'tenso') * (1 - tramo(t, VUELTA, 0.45, 'natural'))} />
                  </Escenario>
                  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: fuente.maquina, fontSize: 30, color: TINTA, lineHeight: 1 }}>EL REPARTO</div>
                </div>
              </Pieza>
              <Flecha de={[CORR.x + 60, CORR.y - 132]} a={[FOTO_REP.x - 120, FOTO_REP.y + 162]} tipo={rReparto.tipo} rotulos={[{ texto: rReparto.texto, pos: 0.83, lado: -1 }]} en={EN.flecha_reparto} dura={0.8}
                curva={-0.22} t={t} fps={FPS} opacidad={fReparto.opacidad} opacidadRotulo={fReparto.opacidadRotulo} />
            </>
          ) : null}

          {/* --- zona de 1758-1764: Ulloa, Holgado y las flechas --- */}
          {enZonaB ? (
            <>
              <Pieza x={ULLOA.x} y={ULLOA.y} ancho={ULLOA.ancho} rot={-1.5} t={t} chinche={chinche(ULLOA.ancho, -1)}>
                <MarcoBando bando={bando(ulloa)} ancho={ULLOA.ancho} tam={22}>{fotoDe('ulloa', `${RT}medallon-ulloa.png`, 'ULLOA', ULLOA.ancho)}</MarcoBando>
              </Pieza>
              <Hilo de={[X(1762) + 170, 196]} a={[HOLGADO.x - HOLGADO.ancho / 2 + 6, HOLGADO.y - 80]} en={EN['h-residencia-1762'] + 0.4} color="#6b5332" t={t} />
              <Pieza x={HOLGADO.x} y={HOLGADO.y} ancho={HOLGADO.ancho} rot={2} cae={cae('holgado')} t={t} chinche={chinche(HOLGADO.ancho, 1, 'negra')}>
                <MarcoBando bando={bando(holgado)} ancho={HOLGADO.ancho}>
                  {fotoDe('holgado', 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-juez.png', 'HOLGADO', HOLGADO.ancho)}
                </MarcoBando>
              </Pieza>
              <Flecha de={[HOLGADO.x - HOLGADO.ancho / 2 - 14, HOLGADO.y + 20]} a={[ULLOA.x + ULLOA.ancho / 2 + 24, ULLOA.y + 62]} tipo="denuncia" texto="LE ABRE JUICIO DE RESIDENCIA"
                en={EN.flecha_juicio} dura={0.85} curva={-0.05} ladoRotulo={1} t={t} fps={FPS} opacidad={fJuicio.opacidad} opacidadRotulo={fJuicio.opacidadRotulo} />
              <Flecha de={[AMAT.x - AMAT.ancho / 2 - 22, AMAT.y + 80]} a={[ULLOA.x + ULLOA.ancho / 2 + 22, ULLOA.y - 60]} tipo={rInvest.tipo} en={EN.flecha_investigaciones} dura={0.9}
                curva={-0.06} rotulos={[{ texto: rInvest.texto, pos: 0.74, lado: -1 }]} t={t} fps={FPS} opacidad={fInvest.opacidad} opacidadRotulo={fInvest.opacidadRotulo} />
              <Flecha de={[ULLOA.x - 50, ULLOA.y - 156]} a={[AMAT.x - AMAT.ancho / 2 - 30, AMAT.y - 60]} tipo={rSoborno.tipo} estado="no_paso" en={EN.flecha_soborno} dura={1.1}
                curva={-0.2} rotulos={[{ texto: `${rSoborno.texto} PESOS`, pos: 0.64, lado: -1, en: EN.cifra_soborno }]} t={t} fps={FPS} opacidad={fSoborno.opacidad} opacidadRotulo={fSoborno.opacidadRotulo} />
            </>
          ) : null}

          {/* --- la leyenda de los dos bandos (corte) --- */}
          {enLeyenda ? (
            <>
              <Tira x={LEY.x} y={LEY.y - 400} texto="DOS BANDOS, DOS COLORES" tam={46} rot={-0.6} />
              {([
                { dx: -560, b: bando(amat), src: `${RT}medallon-amat.png`, pie: 'AMAT', nota: 'el libro le atribuye el abuso' },
                { dx: 0, b: bando(ulloa), src: `${RT}medallon-ulloa.png`, pie: 'ULLOA', nota: 'denunció o intentó frenarlo' },
                { dx: 560, b: 'doble' as Bando, src: `${RT}medallon-la-fuente-1825.png`, pie: 'LA FUENTE · EP. 2', nota: 'hizo las dos cosas' },
              ]).map((f, i) => (
                <div key={f.pie}>
                  <Pieza x={LEY.x + f.dx} y={LEY.y - 20} ancho={250} rot={[-2, 1.5, -1][i]} cae={LEYENDA + 0.5 + i * 0.22} t={t} chinche={{ color: 'crema', dx: i === 0 ? 76 : i === 1 ? -76 : 76, dy: -altoFoto(250) / 2 + 12, tam: 40 }}>
                    <MarcoBando bando={f.b} ancho={250} tam={24}>{fotoDe(f.pie, f.src, f.pie, 250)}</MarcoBando>
                  </Pieza>
                  <Tira x={LEY.x + f.dx} y={LEY.y + 300} texto={f.nota} tam={27} rot={[1, -1, 1][i]} k={tramo(t, LEYENDA + 0.75 + i * 0.22, 0.25, 'tenso')} />
                </div>
              ))}
              <Tira x={LEY.x + 560} y={LEY.y + 372} texto="marco partido" sub={fuenteP.fuentes.slice(0, 2).join('; ').replace(/Q, /g, 'Quiroz, ')} tam={30} rot={0.6} k={tramo(t, LEYENDA + 1.4, 0.25, 'tenso')} />
            </>
          ) : null}

          {enVuelo ? null : cuervo}
        </Capa>

        {/* Amat, en su capa: sube hacia la cámara en el cambio de foco (su sombra queda en el tablero y se ablanda) */}
        {enZonaB && t >= EN.amat ? (
          <>
            {zAmat > 1 ? (
              <Capa z={0}>
                <div style={{ position: 'absolute', left: AMAT.x - AMAT.ancho / 2 + zAmat * 0.3, top: AMAT.y - hFoto / 2 + zAmat * 0.52, width: AMAT.ancho, height: hFoto,
                  background: 'rgba(0,0,0,.5)', filter: `blur(${6 + zAmat * 0.16}px)`, opacity: 0.75, transform: 'rotate(2deg)' }} />
              </Capa>
            ) : null}
            <Capa z={zAmat}>
              <Pieza x={AMAT.x} y={AMAT.y} ancho={AMAT.ancho} rot={1.5} cae={cae('amat')} t={t} chinche={chinche(AMAT.ancho, 1, 'negra')}>
                <MarcoBando bando={bando(amat)} ancho={AMAT.ancho} tam={22}>
                  <FotoExpediente src={`${RT}medallon-amat.png`} origen={ORIGEN} recorte={RECORTE} ancho={AMAT.ancho} pie="AMAT">
                    {/* la cara tranquila se apaga cuando el busto furioso sale (queda el hueco oscuro de la foto) */}
                    {kSale > 0 ? <div style={{ position: 'absolute', left: AMAT.ancho * 0.06, top: AMAT.ancho * 0.06, width: AMAT.ancho * 0.88, height: (AMAT.ancho * 0.88) / 0.8, background: '#3a2a1c', opacity: clamp(kSale * 3) * 0.92 }} /> : null}
                    {conUtileria ? (
                      <>
                        <Exageracion t={t} en={EN.utileria} nivel={3} lentes={1} padre={AMAT.ancho} ojos={[0.5, 0.36]} cuello={[0.5, 0.0]} />
                        <Utileria t={t} en={EN.utileria + 0.75} paso={0.22} padre={AMAT.ancho} piezas={[
                          { cual: 'gorra', x: 0.5, y: 0.085, ancho: 0.6, rot: -6 },
                          { cual: 'reloj-oro', x: 0.0, y: 0.62, ancho: 0.25, rot: -14 },
                          { cual: 'fajo-billetes', x: 1.0, y: 0.66, ancho: 0.32, rot: 12 },
                        ]} />
                      </>
                    ) : null}
                  </FotoExpediente>
                </MarcoBando>
              </Pieza>
            </Capa>
            <Capa z={zBusto}>
              <FueraDeMarco src={`${EXP}expresiones/amat-furioso.png`} px={[1775, 2227]} x={AMAT.x + 3} y={bajoVentana} ancho={258} k={kSale} t={t} en={EN.amat_furioso} giro={2} altura={70} />
              {furioso ? (
                <div style={{ position: 'absolute', left: AMAT.x + AMAT.ancho / 2 + 40, top: AMAT.y + 66, opacity: tramo(t, EN.amat_furioso + 0.35, 0.25, 'natural'), transform: 'rotate(-2deg)',
                  background: '#f1eadb', color: TINTA, fontFamily: fuente.maquina, fontSize: 21, lineHeight: 1.25, letterSpacing: '0.08em', padding: '6px 11px 4px', boxShadow: `inset 0 0 0 1px ${TINTA}55, ${sombraCaja(3)}`, whiteSpace: 'nowrap' }}>
                  RECREACIÓN<br />SEGÚN ULLOA
                </div>
              ) : null}
            </Capa>
          </>
        ) : null}

        {/* el cuervo en vuelo va en una capa cercana: se despega del tablero de verdad */}
        {enVuelo ? <Capa z={130}>{cuervo}</Capa> : null}
      </Mundo3D>

      <LuzTablero />
      <RielCuadro linea={linea} cursor={1560} k={dentro} rotulo="DÉCADA DE 1560" />

      {/* dos expedientes abiertos: el bando se ve antes de leer nada */}
      {t >= ACTAS && t < LEYENDA ? (
        <AbsoluteFill>
          <Acta t={t} entra={ACTAS - 1} cps={150} densa bando={bando(amat)} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 1 · LA PLATA Y EL MERCURIO"
            foto={{ src: `${RT}medallon-amat.png`, origen: ORIGEN, recorte: RECORTE, ancho: 300, estilo: 'clip' }}
            nombre={{ etiqueta: 'NOMBRE', valor: nombreCorto(amat).toUpperCase(), en: ACTAS + 0.15 }}
            cargo={{ etiqueta: 'CARGO Y AÑOS', valor: cargoYAnos(amat).toUpperCase().replace('–', '-'), en: ACTAS + 0.3 }}
            filas={campos(ACTAS + 0.5, [
              ['QUÉ HIZO', 'CON EL FISCAL HOLGADO, ACUSÓ A ULLOA DE «LOS MISMOS DELITOS DE CORRUPCIÓN QUE ÉL HABÍA DENUNCIADO»'],
              ['CUÁNTO', 'SOBORNO QUE PEDÍA AL GOBERNADOR: 10 000 PESOS, SEGÚN ULLOA'],
              ['LO DENUNCIÓ', 'ANTONIO DE ULLOA'],
              ['A QUIÉN PERJUDICÓ', ''],
              ['LO QUE SIGUIÓ', ''],
              ['FUENTE', 'QUIROZ, P. 88 Y N. 68'],
            ])} />
          {t >= ACTA_2 ? (
            <Acta t={t} entra={ACTA_2} cps={150} densa bando={bando(ulloa)} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 1 · LA PLATA Y EL MERCURIO"
              foto={{ src: `${RT}medallon-ulloa.png`, origen: ORIGEN, recorte: RECORTE, ancho: 300, estilo: 'clip' }}
              nombre={{ etiqueta: 'NOMBRE', valor: 'ANTONIO DE ULLOA (1716-1795)', en: ACTA_2 + 0.5 }}
              cargo={{ etiqueta: 'CARGO Y AÑOS', valor: 'GOBERNADOR DE HUANCAVELICA Y SUPERINTENDENTE DE SU MINA, 1758-1764', en: ACTA_2 + 0.65 }}
              filas={campos(ACTA_2 + 0.85, [
                ['QUÉ HIZO', 'CON JORGE JUAN, ESCRIBIÓ EL «DISCURSO» SECRETO DE 1749'],
                ['A QUIÉN ENFRENTÓ', 'AL FISCAL HOLGADO · AL VIRREY AMAT'],
                ['LO QUE NO PAGÓ', 'SE NEGÓ A PAGARLE AL VIRREY UN SOBORNO DE 10 000 PESOS, SEGÚN ULLOA'],
                ['LO ACUSARON', 'EL FISCAL HOLGADO Y EL VIRREY AMAT, DE «LOS MISMOS DELITOS DE CORRUPCIÓN QUE ÉL HABÍA DENUNCIADO»'],
                ['FUENTE', 'QUIROZ, PP. 59-62, 72, 84-90'],
              ])}
              sello={{ ...selloContinua(2), en: ACTA_2 + 2.1 }} />
          ) : null}
        </AbsoluteFill>
      ) : null}

      <Sorpresa t={t} en={SORPRESA} dura={SORPRESA_DURA} />
      <CruzaYTapa t={t} en={CRUCE} dura={CRUCE_DURA}><CarpetaQueCruza /></CruzaYTapa>

      {/* --- sonido: la voz del Ep. 1 y los golpes de lo que entra (sin música: es una muestra) --- */}
      <Voz />
      {['corregidores', 'foto_reparto', 'holgado', 'amat'].map((id) => <Sfx key={id} nombre="carta" en={cae(id)} fps={FPS} volumen={0.4} />)}
      {['flecha_reparto', 'flecha_juicio', 'flecha_investigaciones', 'flecha_soborno'].map((id) => <Sfx key={id} nombre="pluma" en={EN[id]} fps={FPS} volumen={0.3} dura={0.9} />)}
      {['h-corregidor-1560', 'h-residencia-1762', 'h-amat-1761'].map((id) => <Sfx key={id} nombre="hoja" en={EN[id] + 0.25} fps={FPS} volumen={0.3} />)}
      <Sfx nombre="saco" en={EN.esc_mesa + 0.65} fps={FPS} volumen={0.35} />
      {TICS.map((s, i) => <Sfx key={`tic${i}`} nombre="tic" en={s} fps={FPS} volumen={0.4} />)}
      <Sfx nombre="soplo" en={DESPEGA} fps={FPS} volumen={0.3} />
      <Sfx nombre="golpe" en={EN.amat_furioso} fps={FPS} volumen={0.45} />
      <Sfx nombre="golpe" en={SORPRESA} fps={FPS} volumen={0.5} />
      <Sfx nombre="monedas" en={EN.utileria + 1.2} fps={FPS} volumen={0.3} dura={1.2} />
      <Sfx nombre="carpeta" en={CRUCE + 0.25} fps={FPS} volumen={0.5} />
      <Sfx nombre="carpeta" en={ACTA_2 + 0.4} fps={FPS} volumen={0.45} />
      <Sfx nombre="sello" en={ACTA_2 + 2.1} fps={FPS} volumen={0.5} />
    </AbsoluteFill>
  );
};
