import type { ReactNode } from 'react';
import { Img, staticFile } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { azar } from '../../direction/azar';
import { fuente } from '../../estilo/fuentes';
import { ALTURA, sombraCaja, sombraDe, sombraSilueta } from './sombras';

/**
 * Recortes que levitan, estilo Vox (DIRECCION_EXPEDIENTE §11): piezas en semitono con borde blanco de tijera que entran
 * con un rebote corto, flotan apenas y se pegan con un golpe.
 *
 * El semitono y el borde salen por programación, con un filtro SVG, sobre cualquier imagen que ya tengamos (un
 * medallón, un objeto de ChatGPT o Higgsfield): no gasta créditos ni deja archivos nuevos. Los recortes de Higgsfield
 * ya traen semitono y borde: van con `semitono={false}` y `borde={0}`.
 */

export type MovRecorte = {
  /** Segundo en que entra y desde dónde (desplazamiento en px y giro inicial). */
  entra: number;
  desde?: [number, number];
  giroDesde?: number;
  /** Segundo en que se pega (golpe). Antes de eso, levita. */
  pega?: number;
  /** Amplitud de la levitación en px (apenas: 4–8). */
  flota?: number;
};

type Props = MovRecorte & {
  id: string;
  t: number;
  x: number;
  y: number;
  ancho: number;
  rot?: number;
  /** Imagen (ruta desde public/) o contenido propio (children). */
  src?: string;
  /** Ventana sobre la imagen en fracciones del ancho (como Foto.tsx); sin ella, la imagen entera. */
  recorte?: { cx: number; cy: number; ancho: number; aspecto: number };
  origen?: [number, number];
  semitono?: boolean;
  /** Tamaño de la trama (px de pantalla entre puntos). */
  trama?: number;
  tinta?: string;
  papel?: string;
  /** Ancho del borde blanco de tijera (px). 0 = sin borde. */
  borde?: number;
  /** Corte a tijera del contorno (tramos rectos con quiebres): para un rectángulo de foto. */
  tijera?: boolean;
  /** Lo que va pegado encima del recorte (sin su filtro): viaja con él (los lentes y la cadena de la exageración). */
  encima?: ReactNode;
  children?: ReactNode;
};

/** Contorno cortado a tijera: tramos rectos que cambian apenas de ángulo, como un corte a mano. */
const contornoTijera = (semilla: number): string => {
  const r = azar(semilla);
  const pts: string[] = [];
  const lado = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const k = i / n;
      const j = i === 0 ? 0 : r.rango(-1.6, 1.6);
      const x = x0 + (x1 - x0) * k + (y0 === y1 ? 0 : j);
      const y = y0 + (y1 - y0) * k + (x0 === x1 ? 0 : j);
      pts.push(`${clamp(x, 0, 100).toFixed(2)}% ${clamp(y, 0, 100).toFixed(2)}%`);
    }
  };
  const m = () => r.rango(0.6, 2.6);
  lado(m(), m(), 100 - m(), m(), 5);
  lado(100 - m(), m(), 100 - m(), 100 - m(), 6);
  lado(100 - m(), 100 - m(), m(), 100 - m(), 5);
  lado(m(), 100 - m(), m(), m(), 6);
  return `polygon(${pts.join(', ')})`;
};

/** Trama de semitono a 45°: punto blanco en el centro y en las esquinas de cada celda (valor 1 en el punto, 0 lejos). */
const tramaDataUri = (p: number): string => {
  const g = `<radialGradient id='g'><stop offset='0' stop-color='white'/><stop offset='1' stop-color='black'/></radialGradient>`;
  const r = p * 0.72;
  const c = (x: number, y: number) => `<circle cx='${x}' cy='${y}' r='${r}' fill='url(%23g)' style='mix-blend-mode:lighten'/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${p}' height='${p}'><defs>${g}</defs><rect width='${p}' height='${p}' fill='black'/>${c(p / 2, p / 2)}${c(0, 0)}${c(p, 0)}${c(0, p)}${c(p, p)}</svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
};

const canal = (hex: string, i: number) => parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16) / 255;

/** El filtro: semitono (opcional) y borde blanco de tijera con su sombra corta de papel. */
export const FiltroRecorte: React.FC<{ id: string; semitono: boolean; trama: number; tinta: string; papel: string; borde: number; elevado: number }> = ({ id, semitono, trama, tinta, papel, borde, elevado }) => {
  const tm = (c: number) => `${(canal(papel, c) - canal(tinta, c)).toFixed(3)} 0 0 0 ${canal(tinta, c).toFixed(3)}`;
  const sombra = sombraDe(mix(ALTURA.recorte, 42, elevado));
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          {semitono ? (
            <>
              {/* 1 − luminancia (un poco oscurecida: la piel clara no se pierde en el blanco del papel) y alfa 1: la resta de abajo no puede tocar el alfa */}
              <feColorMatrix in="SourceGraphic" type="matrix" result="gris"
                values="-0.2 -0.67 -0.07 0 1.06  -0.2 -0.67 -0.07 0 1.06  -0.2 -0.67 -0.07 0 1.06  0 0 0 0 1" />
              <feImage href={tramaDataUri(trama)} x={0} y={0} width={trama} height={trama} result="celda" />
              <feTile in="celda" result="trama" />
              {/* trama − luminancia = trama + (1 − luminancia) − 1; así el alfa queda en 1 + 1 − 1 = 1 */}
              <feComposite in="trama" in2="gris" operator="arithmetic" k1={0} k2={1} k3={1} k4={-1} result="dif" />
              <feComponentTransfer in="dif" result="bn">
                <feFuncR type="linear" slope={-40} intercept={1} />
                <feFuncG type="linear" slope={-40} intercept={1} />
                <feFuncB type="linear" slope={-40} intercept={1} />
              </feComponentTransfer>
              <feColorMatrix in="bn" type="matrix" values={`${tm(0)}  ${tm(1)}  ${tm(2)}  0 0 0 0 1`} result="color0" />
              <feComposite in="color0" in2="SourceAlpha" operator="in" result="imagen" />
            </>
          ) : <feOffset in="SourceGraphic" dx={0} dy={0} result="imagen" />}
          {borde > 0 ? (
            <>
              <feMorphology in="SourceAlpha" operator="dilate" radius={borde} result="ancho" />
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={4} result="ruido" />
              <feDisplacementMap in="ancho" in2="ruido" scale={borde * 0.9} xChannelSelector="R" yChannelSelector="G" result="corte" />
              <feFlood floodColor="#fbf8f1" />
              <feComposite in2="corte" operator="in" result="borde" />
            </>
          ) : <feOffset in="SourceAlpha" dx={0} dy={0} result="borde" />}
          {/* la sombra sale de sombras.ts (una sola luz): pegado, altura de papel; en el aire, 42 px */}
          <feGaussianBlur in="borde" stdDeviation={sombra.blur * 0.6} result="sb" />
          <feOffset in="sb" dx={sombra.x} dy={sombra.y} result="so" />
          <feColorMatrix in="so" type="matrix" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${(sombra.alfa + sombra.contacto * 0.3).toFixed(3)} 0`} result="sombra" />
          <feMerge>
            <feMergeNode in="sombra" />
            {borde > 0 ? <feMergeNode in="borde" /> : null}
            <feMergeNode in="imagen" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
};

/**
 * Coreografía de un recorte: entra con un rebote corto (`ligero` + asentamiento de un rebote), levita (seno lento,
 * con la sombra larga de lo que está en el aire) y se pega con un golpe (se pasa 4 % de tamaño y vuelve en dos
 * cuadros; la sombra se acorta). Papel visto desde arriba: no se deforma (CLAUDE.md §4).
 */
export const movimientoRecorte = (t: number, m: MovRecorte, semilla: number) => {
  const k = tramo(t, m.entra, 0.42, 'ligero');
  const rebote = asienta(t, m.entra + 0.42, 1, 13, 9);
  const [dx, dy] = m.desde ?? [0, -260];
  const fase = (semilla % 97) * 0.21;
  const pegado = m.pega === undefined ? 0 : tramo(t, m.pega - 0.1, 0.1, 'tenso');
  const amp = (m.flota ?? 6) * (1 - pegado);
  const flY = amp * Math.sin(t * 2 * Math.PI * 0.42 + fase), flR = 0.6 * (1 - pegado) * Math.sin(t * 2 * Math.PI * 0.3 + fase);
  const golpe = m.pega === undefined ? 0 : asienta(t, m.pega, 0.045, 32, 13);
  const tx = (1 - k) * dx + rebote * dx * -0.04;
  const ty = (1 - k) * dy + rebote * dy * -0.04 + flY;
  const giro = (1 - k) * (m.giroDesde ?? -8) + flR;
  const escala = mix(1.03, 1, pegado) + golpe;
  return { k, tx, ty, giro, escala, elevado: k <= 0 ? 1 : 1 - pegado, visible: k > 0 };
};

export const Recorte: React.FC<Props> = ({
  id, t, x, y, ancho, rot = 0, src, recorte, origen = [1024, 1024], semitono = true, trama = 7, tinta = '#231a12', papel = '#efe8d8', borde = 9, tijera = false,
  entra, desde, giroDesde, pega, flota, encima, children,
}) => {
  const sem = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
  const mv = movimientoRecorte(t, { entra, desde, giroDesde, pega, flota }, sem);
  if (!mv.visible) return null;
  let cuerpo: ReactNode = children;
  if (src && recorte) {
    const [W] = origen;
    const cw = recorte.ancho * W, esc = ancho / cw, alto = ancho / recorte.aspecto;
    cuerpo = (
      <div style={{ position: 'relative', width: ancho, height: alto, overflow: 'hidden', clipPath: tijera ? contornoTijera(sem) : undefined }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', maxWidth: 'none', width: W * esc, left: -(recorte.cx * W - cw / 2) * esc, top: -(recorte.cy * W - cw / recorte.aspecto / 2) * esc }} />
      </div>
    );
  } else if (src) {
    cuerpo = <Img src={staticFile(src)} style={{ width: ancho, display: 'block', clipPath: tijera ? contornoTijera(sem) : undefined }} />;
  }
  // la sombra larga se dibuja con el filtro; su elevación se redondea a décimos para no rehacer el filtro en cada cuadro
  const elev = Math.round(mv.elevado * 10) / 10;
  const fid = `${id}-f${Math.round(elev * 10)}`;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <FiltroRecorte id={fid} semitono={semitono} trama={trama} tinta={tinta} papel={papel} borde={borde} elevado={elev} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: ancho, transform: `translate(-50%, -50%) translate(${mv.tx}px, ${mv.ty}px) rotate(${rot + mv.giro}deg) scale(${mv.escala})`,
        opacity: clamp(mv.k * 3) }}>
        <div style={{ filter: `url(#${fid})` }}>{cuerpo}</div>
        {encima}
      </div>
    </div>
  );
};

/**
 * Un recorte que se pega encima de otro (la exageración, §11): cae hacia la cámara en 0,18 s (`tenso`), se pasa apenas
 * de tamaño, golpea y queda con la sombra corta de un papel pegado. Posición y ancho en fracciones del recorte de abajo.
 * Solo sobre quien la fuente da por responsable, con su página (DIRECCION_EXPEDIENTE §11).
 */
export const Pegado: React.FC<{ src: string; t: number; en: number; padre: number; x: number; y: number; ancho: number; rot?: number;
  /** El recorte en espejo (la variante tres cuartos de los lentes, para una cara que mira al otro lado). */ espejo?: boolean }> = ({ src, t, en, padre, x, y, ancho, rot = 0, espejo = false }) => {
  const k = tramo(t, en - 0.18, 0.18, 'tenso');
  if (k <= 0) return null;
  const s = mix(1.6, 1, k) + asienta(t, en, 0.05, 30, 12);
  const w = ancho * padre;
  return (
    <div style={{ position: 'absolute', left: x * padre, top: y * padre, width: w, transform: `translate(-50%, -50%) rotate(${rot + (1 - k) * 10}deg) scale(${s})`, opacity: clamp(k * 3),
      filter: sombraSilueta(mix(40, ALTURA.recorte, k)) }}>
      <Img src={staticFile(src)} style={{ width: '100%', display: 'block', transform: espejo ? 'scaleX(-1)' : undefined }} />
    </div>
  );
};

/** Un par de lentes ya puesto sobre los ojos de la cara activa (§25.7): lo calcula el constructor (`riel_piezas.puesta_lentes`). */
export type PuestaLentes = { src: string; x: number; y: number; ancho: number; rot: number; espejo?: boolean };

/** Recortes de la exageración (Higgsfield, muestra 18: `RECURSOS.md`). */
export const RECORTES_EXAGERACION = {
  cadena: 'compartido/imagenes/expediente/recortes/cadena-oro.png',
  lentes: 'compartido/imagenes/expediente/recortes/lentes-oscuros.png',
} as const;

export type NivelExageracion = 1 | 2 | 3;
export type TallaCadena = 'chica' | 'mediana' | 'grande';

/**
 * La escala de la exageración (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §14): «a más robo, cadenas más grandes y hasta dos
 * pares de lentes». El nivel sigue al monto que da la fuente, no a la sospecha (§15: Torrico en 2, no en 3).
 *   1 · cadena chica y un par (Vega, Quirós, los comisionados)
 *   2 · cadena mediana y un par (La Fuente: más de 200 000 pesos)
 *   3 · cadena grande, doble vuelta, y dos pares (Castelldosrius, el mayor del Ep. 1)
 * `lentes` cambia el número de pares cuando el guion lo pide (Amat y Pezuela: grande con un par).
 */
export const NIVELES_EXAGERACION: Record<NivelExageracion, { cadena: TallaCadena; lentes: 1 | 2 }> = {
  1: { cadena: 'chica', lentes: 1 },
  2: { cadena: 'mediana', lentes: 1 },
  3: { cadena: 'grande', lentes: 2 },
};

/**
 * Las tres tallas de cadena, en fracciones del ancho del retrato. La chica se queda dentro del pecho; la mediana llega a
 * los hombros; la grande se sale del recorte (es caricatura: se nota pegada) y lleva una segunda vuelta más abajo.
 */
const TALLAS: Record<TallaCadena, { ancho: number; y: number; vueltas: number }> = {
  chica: { ancho: 0.34, y: 1.02, vueltas: 1 },
  mediana: { ancho: 0.52, y: 1.07, vueltas: 1 },
  grande: { ancho: 0.74, y: 1.12, vueltas: 2 },
};

/**
 * La exageración pegada sobre un retrato (§11, §14): lentes oscuros y cadena de oro según el nivel. Va como `encima` de un
 * `Recorte` (viaja con él). `ojos` y `cuello`: dónde caen, en fracciones del ancho del retrato (cada retrato tiene su cara).
 * Orden de pegado: el par de lentes en `en`, la cadena 0,35 s después y, en el nivel 3, el segundo par (subido a la frente)
 * y la segunda vuelta, cada uno 0,3 s más tarde: crece a la vista. `tira`: una línea de cautela pegada debajo
 * (`SEGÚN ULLOA`), cuando el monto es la versión de otro.
 *
 * Solo sobre quien la fuente da por responsable, con su página (DIRECCION_EXPEDIENTE §11): eso lo decide el guion, no la pieza.
 */
export const Exageracion: React.FC<{
  t: number; en: number; nivel: NivelExageracion; padre: number;
  ojos?: [number, number];
  /** Centro del cuello (x) y cuánto subir o bajar la cadena respecto de su talla (y), en fracciones del ancho. */
  cuello?: [number, number];
  lentes?: 1 | 2; tira?: string; tiraEn?: number;
  /**
   * Los lentes caen DESPUÉS de los gestos (§25.7): `lentesEn` separa su segundo del de la cadena (por defecto, `en`), y `puesta`
   * trae cada par ya puesto sobre los ojos de la cara que se ve entonces, con la variante de su pose (frente o tres cuartos, en
   * espejo si mira al otro lado). Sin `puesta`, el par va a `ojos` con el tamaño de siempre (los episodios ya armados).
   */
  lentesEn?: number; puesta?: PuestaLentes[];
}> = ({ t, en, nivel, padre, ojos = [0.45, 0.34], cuello = [0.48, 0], lentes, tira, tiraEn, lentesEn, puesta }) => {
  const n = NIVELES_EXAGERACION[nivel];
  const pares = lentes ?? n.lentes;
  const talla = TALLAS[n.cadena];
  const yCadena = talla.y + cuello[1];
  const enCadena = en + 0.35;
  const kT = tira ? tramo(t, tiraEn ?? enCadena + 0.5, 0.3, 'tenso') : 0;
  return (
    <>
      {talla.vueltas > 1 ? (
        <Pegado src={RECORTES_EXAGERACION.cadena} t={t} en={enCadena + 0.3} padre={padre} x={cuello[0] + 0.02} y={yCadena + 0.16} ancho={talla.ancho * 1.12} rot={5} />
      ) : null}
      <Pegado src={RECORTES_EXAGERACION.cadena} t={t} en={enCadena} padre={padre} x={cuello[0]} y={yCadena} ancho={talla.ancho} rot={-4} />
      {puesta?.length ? puesta.slice(0, pares).map((q, i) => (
        <Pegado key={`l${i}`} src={q.src} t={t} en={(lentesEn ?? en) + i * (talla.vueltas > 1 ? 0.95 : 0.65)} padre={padre} x={q.x} y={q.y} ancho={q.ancho} rot={q.rot} espejo={q.espejo} />
      )) : <Pegado src={RECORTES_EXAGERACION.lentes} t={t} en={lentesEn ?? en} padre={padre} x={ojos[0]} y={ojos[1]} ancho={0.52} rot={-5} />}
      {pares > 1 && !puesta?.length ? (
        // el segundo par, subido a la frente: no tapa la cara, se suma
        <Pegado src={RECORTES_EXAGERACION.lentes} t={t} en={(lentesEn ?? en) + (talla.vueltas > 1 ? 0.95 : 0.65)} padre={padre} x={ojos[0] + 0.03} y={ojos[1] - 0.2} ancho={0.46} rot={7} />
      ) : null}
      {tira && kT > 0 ? (
        <div style={{ position: 'absolute', left: padre * 0.5, top: padre * (yCadena + 0.36), transform: `translate(-50%, -50%) rotate(-3deg) scale(${mix(1.3, 1, kT)})`, opacity: clamp(kT * 3),
          whiteSpace: 'nowrap', background: '#efe8d8', color: '#231a12', fontFamily: fuente.maquina, fontSize: Math.max(22, padre * 0.075), padding: '5px 14px 4px',
          boxShadow: sombraCaja(ALTURA.papel), borderLeft: '5px solid #231a12' }}>{tira}</div>
      ) : null}
    </>
  );
};
