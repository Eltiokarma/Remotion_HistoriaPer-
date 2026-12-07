import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';

/**
 * Muestra 23 · «dos varas de medir»: la cuenta de la colonia (Ep. 1, ESC 9) con su proporción verdadera.
 * Propuesta de `videos/005-la-plata-y-el-mercurio/auditoria_cuenta_s09_2026-12-07.md`; no toca el episodio.
 *
 * Afirmación (≤ 25 palabras): la misma columna de dos millones mide casi seis rayas en la vara del gasto y cuatro de cien en la del PBI.
 *
 * Idea: los datos van en LARGO sobre una base común (se juzga mejor que el área), y la «vara» es una regla visible: rayas de un
 * millón con sus números a la izquierda. La columna roja de lo desviado (2,0) no cambia nunca de lugar ni de ancho; cuando entra el
 * PBI, lo que cambia es la REGLA (las rayas se aprietan 8 veces y sus números pasan de 1, 2, 3 a 10, 20, 30, 40): se ve que cambió
 * la vara, no la plata. Datos de Quiroz, cuadro 1.2, p. 125 (década 1750-1759): desviado 2,0; gasto 3,4; plata 4,8; PBI 48.
 *
 * Tiempo: la voz real (`voz/s09.mp3`) desde el segundo 43,3; en este tramo la escena no tiene respiros, así que segundo de la
 * escena = segundo de la voz. Anclajes por palabra (`voz_palabras.json`, cotejado con silencedetect: ±0,3 s).
 */

export const T0 = 43.3;
export const TOTAL_23 = Math.round((87.8 - T0) * FPS);

const D = { desviado: 2.0, gasto: 3.4, plata: 4.8, pbi: 48 }; // millones de pesos al año, 1750-1759 (Q, cuadro 1.2, p. 125)

// anclajes en segundos de la VOZ (se restará T0)
const V = {
  gasto: 44.6, // «la primera es el gasto»
  tresMillones: 48.9, // «unos tres millones y medio»
  diez: 52.74, // «por cada diez pesos»
  desviado: 54.98, // «lo desviado equivalía…»
  casiSeis: 56.24, // «…a casi seis»
  segunda: 60.42, // «la segunda es mucho más grande»
  pbi: 62.74, // «el PBI»
  plata: 67.82, // «a partir de la plata»
  cuarentaYOcho: 69.86, // «unos cuarenta y ocho millones»
  mismos: 73.5, // «los mismos dos millones»
  cuatro: 75.56, // «cuatro de cada cien»
  noSonDos: 78.86, // «no son dos resultados…»
  mismos2: 81.42, // «son los mismos dos millones»
};

// composición (1920 × 1080; COMPOSICION_PANTALLA, esquema C): la regla y las columnas en los dos tercios izquierdos, la conclusión en el tercio derecho
const BASE = 920; // la base común
const S_A = 130; // px por millón con la vara del gasto (la columna roja: 260 px)
const S_B = (BASE - 150) / D.pbi; // px por millón con la vara del PBI: 48 millones caben justo bajo el riel (16 px por millón)
const ANCHO = 170;
const X_GASTO = 560; // borde izquierdo de cada columna
const X_DESV = 780;
const X_PBI = 1040;
const X_REGLA = 520; // números de la regla, alineados a la derecha
const X_TEXTO = 1280; // el tercio derecho: la conclusión

const COLOR = { gasto: '#8a6a3e', desviado: '#7b2d18', pbi: '#4f5a42', plata: '#9aa0a6', papel: '#ede4d3', ocre: '#c2a878', oro: '#f3d58a', rojo: '#b3261e', tinta: '#0e0c0a' };

const Rot: React.FC<{ x: number; y: number; t: number; en: number; size: number; color?: string; familia?: string; ancla?: 'start' | 'middle' | 'end'; sale?: number; children: React.ReactNode }> = ({
  x,
  y,
  t,
  en,
  size,
  color = COLOR.papel,
  familia = fuente.imprenta,
  ancla = 'start',
  sale,
  children,
}) => {
  const k = tramo(t, en, 0.35) * (sale === undefined ? 1 : 1 - tramo(t, sale, 0.3));
  if (k <= 0) return null;
  return (
    <text x={x} y={y + (1 - k) * 6} fontSize={size} fill={color} fontFamily={familia} textAnchor={ancla} opacity={k} style={{ paintOrder: 'stroke', stroke: COLOR.tinta, strokeWidth: 5, strokeOpacity: 0.6, fontVariantNumeric: 'lining-nums' }}>
      {children}
    </text>
  );
};

export const MuestraDosVaras: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS + T0; // se trabaja en segundos de la voz

  // la vara: la escala pasa de S_A a S_B cuando la voz anuncia «la segunda es mucho más grande» (la regla se aprieta; la plata no)
  const kVara = tramo(t, V.segunda + 0.5, 2.2, 'solemne');
  const S = mix(S_A, S_B, kVara);
  const y = (m: number) => BASE - m * S;

  // columnas
  const hGasto = D.gasto * tramo(t, V.gasto, 1.2, 'pesado');
  const kPlata = tramo(t, V.plata, 0.6, 'pesado');
  const COPIAS = 10; // el PBI = la plata × 10 (supuesto de Quiroz: la plata, el 10 % del PBI)
  const copiasPlata = clamp(Math.floor((t - (V.plata + 0.7)) / 0.14) + 1, 0, COPIAS - 1);
  const hPbi = kPlata * D.plata + copiasPlata * D.plata;

  // las diez rayas del gasto («por cada diez pesos») y su continuación sobre lo desviado («casi seis»)
  const kDiez = tramo(t, V.diez, 0.8, 'natural');
  const kSeis = tramo(t, V.desviado, 1.2, 'natural');
  const salenRayas = V.segunda + 0.3;
  const kRayas = kDiez * (1 - tramo(t, salenRayas, 0.4));

  // los mismos 2 millones contra el PBI: 24 copias punteadas suben por la columna del PBI (48 ÷ 2 = 24)
  const copiasRojas = clamp(Math.floor((t - (V.mismos + 0.3)) / 0.07) + 1, 0, 24);
  const kCopias = t < V.mismos + 0.3 ? 0 : 1 - 0.55 * tramo(t, V.noSonDos, 0.6);

  // la regla: una raya por millón; los números de a 1 se ven con la vara del gasto y se apagan al apretarse; los de a 10 quedan
  const rayas = Array.from({ length: 49 }, (_, m) => m);
  const kNumUno = clamp((S - 50) / 40, 0, 1);

  const fondoK = 0.5;
  return (
    <AbsoluteFill style={{ background: '#1c1b19' }}>
      <Audio src={staticFile('videos/005-la-plata-y-el-mercurio/voz/s09.mp3')} startFrom={Math.round(T0 * FPS)} />
      <Sfx nombre="pluma" en={V.diez - T0} fps={FPS} volumen={0.25} dura={0.8} />
      <Sfx nombre="engranaje" en={V.segunda + 0.5 - T0} fps={FPS} volumen={0.18} dura={2.0} />
      <Sfx nombre="monedas" en={V.plata + 0.7 - T0} fps={FPS} volumen={0.18} dura={1.4} />
      {Array.from({ length: 24 }, (_, i) => (i % 3 === 0 ? <Sfx key={i} nombre="tic" en={V.mismos + 0.3 + i * 0.07 - T0} fps={FPS} volumen={0.1} /> : null))}
      <Img
        src={staticFile('videos/003-la-deuda-defraudada/imagenes/chatgpt/fondo-mesa-expediente.png')}
        style={{ position: 'absolute', width: 2040, left: -60, top: 540 - 1020 * (1080 / 1920), filter: `brightness(${fondoK}) contrast(0.97) saturate(0.86) sepia(0.14)` }}
      />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="pliego">
            <rect x={300} y={140} width={1000} height={BASE - 140 + 2} />
          </clipPath>
        </defs>

        {/* la regla: rayas de un millón, más marcadas cada diez; los números, a la izquierda y alineados a la derecha */}
        <g clipPath="url(#pliego)">
          {rayas.map((m) => {
            const yy = y(m);
            if (yy < 140) return null;
            const mayor = m % 10 === 0;
            const op = m === 0 ? 0.9 : mayor ? 0.38 : 0.2 * (0.35 + 0.65 * kNumUno);
            return <line key={m} x1={X_REGLA + 14} x2={X_PBI + ANCHO + 20} y1={yy} y2={yy} stroke={COLOR.papel} strokeWidth={m === 0 ? 2.5 : mayor ? 1.6 : 1} opacity={op} />;
          })}
        </g>
        {rayas.map((m) => {
          const yy = y(m);
          if (yy < 150 || m === 0) return null;
          const op = m % 10 === 0 ? 1 : kNumUno;
          if (op <= 0.01) return null;
          return (
            <text key={m} x={X_REGLA} y={yy + 7} fontSize={22} fill={COLOR.ocre} fontFamily={fuente.mono} textAnchor="end" opacity={op}>
              {m}
            </text>
          );
        })}
        <text x={X_REGLA} y={BASE + 7} fontSize={22} fill={COLOR.ocre} fontFamily={fuente.mono} textAnchor="end">
          0
        </text>
        <text x={300} y={1040} fontSize={18} fill={COLOR.ocre} fontFamily={fuente.mono}>
          CADA RAYA: UN MILLÓN DE PESOS AL AÑO · DÉCADA 1750-1759 · Q, CUADRO 1.2, P. 125
        </text>

        {/* el gasto: la vara 1 */}
        {hGasto > 0 && <rect x={X_GASTO} y={y(hGasto)} width={ANCHO} height={hGasto * S} fill={COLOR.gasto} stroke={COLOR.tinta} strokeWidth={1.5} />}
        {/* las diez partes del gasto y su continuación punteada sobre lo desviado */}
        {kRayas > 0 &&
          Array.from({ length: 9 }, (_, i) => {
            const m = (D.gasto * (i + 1)) / 10;
            const yy = y(m);
            const ki = clamp(kDiez * 10 - i, 0, 1);
            const ks = clamp(kSeis * 6 - i, 0, 1);
            return (
              <g key={i} opacity={kRayas}>
                <line x1={X_GASTO} x2={X_GASTO + ANCHO * ki} y1={yy} y2={yy} stroke={COLOR.tinta} strokeWidth={2} opacity={0.8} />
                {i < 6 && ks > 0 && <line x1={X_GASTO + ANCHO} x2={X_GASTO + ANCHO + (X_DESV - X_GASTO) * ks} y1={yy} y2={yy} stroke={COLOR.papel} strokeWidth={1.5} strokeDasharray="5 5" opacity={0.75} />}
              </g>
            );
          })}
        {kRayas > 0 &&
          Array.from({ length: 10 }, (_, i) => {
            const ki = clamp(kDiez * 10 - i, 0, 1);
            const yy = y((D.gasto * (i + 0.5)) / 10) + 7;
            return (
              <text key={i} x={X_GASTO + ANCHO / 2} y={yy} fontSize={20} fill={COLOR.papel} fontFamily={fuente.mono} textAnchor="middle" opacity={ki * kRayas}>
                {i + 1}
              </text>
            );
          })}

        {/* lo desviado: la MISMA columna todo el tramo; no cambia de lugar ni de ancho */}
        <rect x={X_DESV} y={y(D.desviado)} width={ANCHO} height={D.desviado * S} fill={COLOR.desviado} stroke={COLOR.tinta} strokeWidth={1.5} />
        {kRayas > 0 &&
          Array.from({ length: 6 }, (_, i) => {
            const ks = clamp(kSeis * 6 - i, 0, 1);
            const top = Math.min(D.desviado, (D.gasto * (i + 1)) / 10);
            const yy = y((D.gasto * i) / 10 + (top - (D.gasto * i) / 10) / 2) + 7;
            return (
              <text key={i} x={X_DESV + ANCHO / 2} y={yy} fontSize={i === 5 ? 16 : 20} fill={COLOR.papel} fontFamily={fuente.mono} textAnchor="middle" opacity={ks * kRayas}>
                {i === 5 ? 'casi 6' : i + 1}
              </text>
            );
          })}

        {/* el PBI = la plata × 10 (supuesto de Quiroz) */}
        {kPlata > 0 && (
          <g>
            <rect x={X_PBI} y={y(hPbi)} width={ANCHO} height={hPbi * S} fill={COLOR.pbi} stroke={COLOR.tinta} strokeWidth={1.5} />
            <rect x={X_PBI} y={y(D.plata * kPlata)} width={ANCHO} height={D.plata * kPlata * S} fill={COLOR.plata} stroke={COLOR.tinta} strokeWidth={1.5} opacity={1 - 0.8 * tramo(t, V.mismos, 0.5)} />
            {Array.from({ length: copiasPlata }, (_, i) => (
              <line key={i} x1={X_PBI} x2={X_PBI + ANCHO} y1={y(D.plata * (i + 1))} y2={y(D.plata * (i + 1))} stroke={COLOR.plata} strokeWidth={1.5} strokeDasharray="6 4" opacity={0.6 * (1 - 0.7 * tramo(t, V.mismos, 0.5))} />
            ))}
          </g>
        )}
        {/* los mismos 2 millones, copiados 24 veces por la columna del PBI */}
        {kCopias > 0 &&
          Array.from({ length: copiasRojas }, (_, i) => (
            <rect key={i} x={X_PBI + 8} y={y(D.desviado * (i + 1)) + 1.5} width={ANCHO - 16} height={D.desviado * S - 3} fill={i === 0 ? COLOR.desviado : 'none'} stroke={COLOR.desviado} strokeWidth={2} opacity={kCopias} />
          ))}
        {/* rótulos al pie, en el eje de cada columna */}
        <Rot x={X_GASTO + ANCHO / 2} y={BASE + 40} t={t} en={V.tresMillones} size={26} ancla="middle" familia={fuente.libro}>
          GASTO · 3,4
        </Rot>
        <Rot x={X_DESV + ANCHO / 2} y={BASE + 40} t={t} en={T0} size={26} ancla="middle" color={COLOR.papel} familia={fuente.libro}>
          DESVIADO · 2,0
        </Rot>
        <Rot x={X_PBI + ANCHO / 2} y={BASE + 40} t={t} en={V.cuarentaYOcho} size={26} ancla="middle" familia={fuente.libro}>
          PBI · 48
        </Rot>
        <Rot x={X_GASTO + ANCHO / 2} y={BASE + 70} t={t} en={V.tresMillones} size={18} ancla="middle" color={COLOR.ocre} familia={fuente.mono}>
          lo que gastaba el gobierno
        </Rot>
        <Rot x={X_PBI + ANCHO / 2} y={BASE + 70} t={t} en={V.cuarentaYOcho} size={18} ancla="middle" color={COLOR.ocre} familia={fuente.mono}>
          todo lo que se producía
        </Rot>
        <Rot x={X_PBI + ANCHO / 2} y={y(D.plata / 2) + 7} t={t} en={V.plata + 0.4} size={20} ancla="middle" color={COLOR.tinta} familia={fuente.mono} sale={V.mismos}>
          PLATA · 4,8
        </Rot>

        {/* el tercio derecho: lo que significa, de a una medida */}
        <Rot x={X_TEXTO} y={300} t={t} en={V.casiSeis + 0.2} size={30} color={COLOR.ocre}>
          CONTRA EL GASTO
        </Rot>
        <Rot x={X_TEXTO} y={370} t={t} en={V.casiSeis + 0.2} size={64} familia={fuente.titulo}>
          CASI 6 DE CADA 10
        </Rot>
        <Rot x={X_TEXTO} y={410} t={t} en={V.casiSeis + 0.6} size={22} color={COLOR.ocre} familia={fuente.mono}>
          59 % · APARTE DE ESOS DIEZ
        </Rot>
        <Rot x={X_TEXTO} y={560} t={t} en={V.plata + 1.0} size={20} color={COLOR.ocre} familia={fuente.mono} sale={V.mismos}>
          PBI ≈ LA PLATA × 10
        </Rot>
        <Rot x={X_TEXTO} y={588} t={t} en={V.plata + 1.0} size={20} color={COLOR.ocre} familia={fuente.mono} sale={V.mismos}>
          SUPUESTO DE QUIROZ · Q, P. 125, NOTA A
        </Rot>
        <Rot x={X_TEXTO} y={560} t={t} en={V.cuatro} size={30} color={COLOR.ocre}>
          CONTRA EL PBI
        </Rot>
        <Rot x={X_TEXTO} y={630} t={t} en={V.cuatro} size={64} familia={fuente.titulo}>
          4 DE CADA 100
        </Rot>
        <Rot x={X_TEXTO} y={670} t={t} en={V.cuatro + 0.4} size={22} color={COLOR.ocre} familia={fuente.mono}>
          CABE 24 VECES EN EL PBI
        </Rot>
        <Rot x={X_TEXTO} y={820} t={t} en={V.mismos2} size={40} color={COLOR.oro} familia={fuente.libro}>
          LOS MISMOS 2 MILLONES,
        </Rot>
        <Rot x={X_TEXTO} y={868} t={t} en={V.mismos2 + 0.3} size={40} color={COLOR.oro} familia={fuente.libro}>
          DOS VARAS DE MEDIR
        </Rot>
      </svg>
    </AbsoluteFill>
  );
};
