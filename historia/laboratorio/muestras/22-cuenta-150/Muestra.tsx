import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';

/**
 * Muestra 22 · la cuenta del interino con su proporción verdadera (Ep. 1, ESC 0, ventana V_CUENTAS).
 * Propuesta de la auditoría `videos/005-la-plata-y-el-mercurio/auditoria_cuenta_2026-12-07.md`; no toca el episodio.
 *
 * Afirmación (≤ 25 palabras): lo que el interino sacaba en un año era la paga de un año de más de 150 trabajadores juntos.
 *
 * La unidad es UN montoncito de plata = lo que cobraba en un año un trabajador libre de la mina (unos 200 pesos; Q, p. 85).
 * Con «más de treinta mil» se levanta un muro de 150 montoncitos (15 columnas de 10), todos del mismo tamaño: 150 × 200 =
 * 30 000. «Más de» se conserva como una cola punteada que sigue después del último (el número es un piso, no un total).
 * Con «unos doscientos» cae UN montoncito junto al trabajador. En la pausa de 1,4 s que sigue, una copia de ese montoncito
 * vuela al muro y calza exacto en una celda (es la misma medida) y un barrido cuenta las columnas: 10, 20… 150.
 * La escala no se deforma: cada montoncito es idéntico (el azar con semilla solo mueve ±1 px su posición y el tono de cada
 * moneda, nunca su alto ni su ancho).
 *
 * El tiempo sale de la voz real (`public/videos/005-la-plata-y-el-mercurio/voz/s00.mp3`): la muestra empieza en el
 * segundo 45,0 de la voz. Los anclajes se midieron con ffmpeg (silencedetect): «Según Ulloa…» 45,0–50,12; «Un trabajador
 * libre…» 50,50–53,43; pausa 53,43–54,87; «Con este caso…» desde 54,87.
 */

export const T0 = 45.0; // segundo de la voz de s00 donde empieza la muestra
export const TOTAL_22 = 12 * FPS;

// anclajes en segundos de la muestra (voz − 45,0)
const A = {
  folios: 0.0, // las tres cuentas se van: ya se leyeron (39,6–44,1) y la mesa necesita aire para la cifra
  treinta: 3.75, // «treinta mil» (≈ 48,75 en la voz)
  trabajador: 5.55, // «Un trabajador libre» (50,55)
  doscientos: 7.95, // «unos doscientos» (≈ 52,95)
  pausa: 8.43, // la pausa de 1,44 s
  vozSigue: 9.87, // «Con este caso…»
};

// la rejilla de la composición (1920 × 1080; COMPOSICION_PANTALLA): el muro arranca en el tercio x = 640 y su suelo es y = 760
const COLS = 15;
const FILAS = 10;
const CW = 46;
const CH = 40;
const X0 = 640;
const SUELO = 760;
const X_TRAB = 1540; // el montoncito del trabajador, sobre el MISMO suelo que el muro: se comparan a la misma altura

const PLATA = { cara: '#dcd6c8', canto: '#9a9384', borde: '#4f4a40', brillo: '#f4f0e6' };
const OCRE = '#c2a878';
const ORO = '#f3d58a';
const PAPEL = '#ede4d3';
const ROJO = '#b3261e';

/** La imprenta del canal (IM Fell) solo trae números antiguos: «30 000» se lee «3o ooo» a tamaño de pantalla. Las cifras van en
 *  EB Garamond con números de caja alta, del mismo cuerpo. */
const Cifra: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tspan fontFamily={fuente.libro} fontWeight={600} style={{ fontVariantNumeric: 'lining-nums' }}>
    {children}
  </tspan>
);

/** Azar con semilla (mulberry32): mismo cuadro, mismo resultado. */
const rng = (semilla: number) => {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Un montoncito: 5 monedas de plata apiladas. Alto y ancho FIJOS (es la unidad); el azar solo corre cada moneda ±0,9 px. */
const Montoncito: React.FC<{ x: number; base: number; semilla: number; opacidad?: number; punteado?: boolean }> = ({ x, base, semilla, opacidad = 1, punteado }) => {
  const r = rng(semilla);
  const RX = 17;
  const RY = 5.5;
  const GROSOR = 4.5;
  const monedas = Array.from({ length: 5 }, (_, i) => ({ dx: (r() - 0.5) * 1.8, y: base - RY - i * GROSOR, tono: r() }));
  if (punteado) {
    const top = base - RY - 4 * GROSOR;
    return (
      <g opacity={opacidad} fill="none" stroke={PLATA.cara} strokeWidth={1.6} strokeDasharray="3 3">
        <path d={`M${x - RX} ${top} L${x - RX} ${base - RY} A${RX} ${RY} 0 0 0 ${x + RX} ${base - RY} L${x + RX} ${top}`} />
        <ellipse cx={x} cy={top} rx={RX} ry={RY} />
      </g>
    );
  }
  return (
    <g opacity={opacidad}>
      <ellipse cx={x + 3} cy={base - 1} rx={RX + 3} ry={RY} fill="#000" opacity={0.35} />
      {monedas.map((m, i) => {
        const cx = x + m.dx;
        const cara = interpolate(m.tono, [0, 1], [0.92, 1.04]);
        return (
          <g key={i}>
            <path d={`M${cx - RX} ${m.y} L${cx - RX} ${m.y + GROSOR} A${RX} ${RY} 0 0 0 ${cx + RX} ${m.y + GROSOR} L${cx + RX} ${m.y} Z`} fill={PLATA.canto} stroke={PLATA.borde} strokeWidth={0.8} />
            <ellipse cx={cx} cy={m.y} rx={RX} ry={RY} fill={PLATA.cara} stroke={PLATA.borde} strokeWidth={0.8} style={{ filter: `brightness(${cara})` }} />
            {i === 4 && <ellipse cx={cx - 4} cy={m.y - 1.2} rx={7} ry={1.6} fill={PLATA.brillo} opacity={0.7} />}
          </g>
        );
      })}
    </g>
  );
};

/** Centro x y suelo de la celda (col, fila): fila 0 es la de abajo. */
const celda = (col: number, fila: number) => ({ x: X0 + CW * col + CW / 2, base: SUELO - CH * fila });

const Texto: React.FC<{ x: number; y: number; t: number; en: number; size: number; color?: string; familia?: string; ancla?: 'start' | 'middle' | 'end'; children: React.ReactNode; peso?: number }> = ({
  x,
  y,
  t,
  en,
  size,
  color = PAPEL,
  familia = fuente.imprenta,
  ancla = 'start',
  children,
  peso,
}) => {
  const k = tramo(t, en, 0.35, 'natural');
  return (
    <text x={x} y={y + (1 - k) * 8} fontSize={size} fill={color} fontFamily={familia} textAnchor={ancla} opacity={k} fontWeight={peso} style={{ paintOrder: 'stroke', stroke: '#0e0c0a', strokeWidth: 5, strokeOpacity: 0.55 }}>
      {children}
    </text>
  );
};

export const MuestraCuenta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;

  // 1 · las tres cuentas no entregadas se van hacia arriba (entran en el episodio con «tesoro / mineros / mercurio»)
  const kFol = tramo(t, A.folios, 0.6, 'ligero');
  const folios = [
    { x: 860, txt: 'EL TESORO', rot: -3 },
    { x: 1190, txt: 'LOS MINEROS', rot: 2 },
    { x: 1520, txt: 'EL MERCURIO', rot: -1 },
  ];

  // 2 · el muro de 150: sube de a fila, de abajo hacia arriba (lo que se apila, se apila desde el suelo)
  const DUR_FILA = 0.12;
  const nacido = (col: number, fila: number) => A.treinta + fila * DUR_FILA + col * 0.006;

  // 3 · la unidad: la copia del montoncito del trabajador vuela a la celda (0, 0) y calza
  const VUELO = { en: A.pausa + 0.02, dura: 0.45 };
  const kV = tramo(t, VUELO.en, VUELO.dura, 'pesado');
  const destino = celda(0, 0);
  const vx = mix(X_TRAB, destino.x, kV);
  const vb = mix(SUELO, destino.base, kV) - Math.sin(kV * Math.PI) * 150; // en arco (§4, principio 7)
  const calza = t >= VUELO.en + VUELO.dura;

  // 4 · el barrido que cuenta columnas: 10, 20… 150, dentro de la pausa
  const BARRE = { en: VUELO.en + VUELO.dura + 0.05, dura: 0.85 };
  const kB = clamp((t - BARRE.en) / BARRE.dura, 0, 1);
  const colsContadas = t < BARRE.en ? 0 : Math.min(COLS, Math.floor(kB * COLS) + 1);
  const cuenta = colsContadas * FILAS;
  const T_150 = BARRE.en + BARRE.dura + 0.05;

  // el trabajador: ciclo v7 «cobra» (4 cuadros a 6 c/s, una vez), mirando a la izquierda, hacia su paga
  const kT = tramo(t, A.trabajador, 0.45, 'ligero');
  const cuadroT = Math.min(3, Math.max(0, Math.floor((t - A.doscientos + 0.2) * 6)));
  const srcTrab = staticFile(`compartido/imagenes/expediente/figuras/v7/trabajador/trabajador-0${cuadroT + 1}.png`);

  return (
    <AbsoluteFill style={{ background: '#1c1b19' }}>
      <Audio src={staticFile('videos/005-la-plata-y-el-mercurio/voz/s00.mp3')} startFrom={Math.round(T0 * FPS)} />
      {/* sonido en los golpes: el muro que se apila, la paga que cae, la copia que calza y un tic por columna contada */}
      <Sfx nombre="monedas" en={A.treinta} fps={FPS} volumen={0.22} dura={1.4} />
      <Sfx nombre="monedas" en={A.doscientos} fps={FPS} volumen={0.18} dura={0.35} />
      <Sfx nombre="metal" en={VUELO.en + VUELO.dura} fps={FPS} volumen={0.2} />
      {Array.from({ length: COLS }, (_, i) => (
        <Sfx key={i} nombre="tic" en={BARRE.en + (i * BARRE.dura) / COLS} fps={FPS} volumen={0.12} />
      ))}
      <Img
        src={staticFile('videos/003-la-deuda-defraudada/imagenes/chatgpt/fondo-mesa-expediente.png')}
        style={{ position: 'absolute', width: 2040, left: 960 - 1020, top: 540 - 1020 * (1080 / 1920), filter: 'brightness(0.55) contrast(0.97) saturate(0.86) sepia(0.14)' }}
      />
      {/* Vega: el medallón y su placa, como en el episodio (x = 405) */}
      <Img src={staticFile('videos/003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-vega.png')} style={{ position: 'absolute', width: 260, left: 405 - 130, top: 420 - 130 }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <rect x={405 - 215} y={575} width={430} height={74} rx={4} fill="#0e0c0a" opacity={0.82} />
        <text x={405} y={606} fontSize={24} fill={PAPEL} fontFamily={fuente.imprenta} textAnchor="middle">PABLO DE LA VEGA Y BÁRCENA</text>
        <text x={405} y={636} fontSize={20} fill={OCRE} fontFamily={fuente.mono} textAnchor="middle">GOBERNADOR INTERINO · 1755-1758</text>

        {/* las tres cuentas, saliendo */}
        {kFol < 1 &&
          folios.map((fo, i) => (
            <g key={i} transform={`translate(${fo.x} ${420 - kFol * 520}) rotate(${fo.rot})`} opacity={1 - kFol}>
              <rect x={-110} y={-150} width={220} height={300} fill="#e6dcc4" stroke="#8a7a5c" />
              <text y={-40} fontSize={24} fontFamily={fuente.imprenta} textAnchor="middle" fill="#1c1b19">CUENTAS DE</text>
              <text y={-10} fontSize={24} fontFamily={fuente.imprenta} textAnchor="middle" fill="#1c1b19">{fo.txt}</text>
              <text y={90} fontSize={22} fontFamily={fuente.mono} textAnchor="middle" fill={ROJO} transform="rotate(-8)">NO ENTREGADAS</text>
            </g>
          ))}

        {/* el rótulo del muro: entra con la cifra (la voz la dice; la pantalla la escribe exacta y con su fuente) */}
        <Texto x={X0} y={296} t={t} en={A.treinta - 0.1} size={32}>
          EL INTERINO: MÁS DE <Cifra>30 000</Cifra> PESOS AL AÑO
        </Texto>
        <Texto x={X0} y={338} t={t} en={A.treinta + 0.1} size={26} color={OCRE} familia={fuente.mono}>
          SEGÚN ULLOA (QUIROZ, P. 85)
        </Texto>

        {/* el muro */}
        {Array.from({ length: FILAS }, (_, fila) =>
          Array.from({ length: COLS }, (_, col) => {
            const n = nacido(col, fila);
            if (t < n) return null;
            const k = tramo(t, n, 0.22, 'tenso');
            const c = celda(col, fila);
            const contada = col < colsContadas;
            return (
              <g key={`${col}-${fila}`}>
                <g transform={`translate(0 ${(1 - k) * -24})`} opacity={k}>
                  <Montoncito x={c.x} base={c.base} semilla={1000 + col * 31 + fila * 7} />
                </g>
                {contada && t < T_150 + 0.6 && <rect x={c.x - CW / 2 + 1} y={c.base - CH + 1} width={CW - 2} height={CH - 2} fill={ORO} opacity={0.16} />}
              </g>
            );
          }),
        )}
        {/* «más de»: el muro no termina en 150; una cola punteada sigue después del último y se desvanece */}
        {[0, 1, 2].map((i) => {
          const c = { x: X0 + CW * (COLS + i) + CW / 2, base: SUELO - CH * (FILAS - 1) };
          const k = tramo(t, A.treinta + FILAS * DUR_FILA + 0.15 + i * 0.12, 0.3, 'natural');
          return <Montoncito key={i} x={c.x} base={c.base} semilla={9} punteado opacidad={k * (0.75 - i * 0.25)} />;
        })}

        {/* la cuenta de columnas, debajo del muro */}
        {colsContadas > 0 && t < T_150 + 0.6 && (
          <>
            <path d={`M${X0} ${SUELO + 14} L${X0} ${SUELO + 22} L${X0 + CW * colsContadas} ${SUELO + 22} L${X0 + CW * colsContadas} ${SUELO + 14}`} fill="none" stroke={ORO} strokeWidth={2.5} />
            <text x={X0 + CW * colsContadas - 4} y={SUELO + 52} fontSize={26} fontFamily={fuente.mono} fill={ORO} textAnchor="end" opacity={1 - tramo(t, T_150 + 0.3, 0.3)}>
              {cuenta}
            </text>
          </>
        )}

        {/* el trabajador libre y su paga de un año */}
        {kT > 0 && (
          <g opacity={kT}>
            {/* lienzo 671 × 1061, pies en 1049/1061: alto 340 → los pies caen en el suelo del muro */}
            <image href={srcTrab} x={1612} y={SUELO - 336} height={340} width={215} transform={`translate(${2 * (1612 + 107.5)} 0) scale(-1 1)`} />
          </g>
        )}
        {t >= A.doscientos && (
          <g transform={`translate(0 ${(1 - tramo(t, A.doscientos, 0.22, 'tenso')) * -60})`} opacity={tramo(t, A.doscientos, 0.22)}>
            <Montoncito x={X_TRAB} base={SUELO} semilla={1000} />
          </g>
        )}
        <Texto x={X_TRAB + 90} y={SUELO + 56} t={t} en={A.doscientos + 0.05} size={28} ancla="middle">
          UN TRABAJADOR LIBRE:
        </Texto>
        <Texto x={X_TRAB + 90} y={SUELO + 90} t={t} en={A.doscientos + 0.05} size={28} ancla="middle">
          UNOS <Cifra>200</Cifra> PESOS AL AÑO
        </Texto>

        {/* la copia que vuela al muro: «es la misma medida» */}
        {t >= VUELO.en && (
          <g>
            {!calza && <Montoncito x={vx} base={vb} semilla={1000} />}
            {calza && t < T_150 + 0.6 && <rect x={destino.x - CW / 2} y={destino.base - CH} width={CW} height={CH} fill="none" stroke={ORO} strokeWidth={3} />}
          </g>
        )}

        {/* la cartela: el cálculo es nuestro, la cifra de partida es de Ulloa */}
        <Texto x={X0} y={890} t={t} en={T_150} size={72} familia={fuente.titulo} color={PAPEL}>
          MÁS DE 150 VECES
        </Texto>
        {t >= T_150 + 0.35 && (
          <path
            d={`M${X0 + 274} 906 q ${55} 5 ${108} -2`} /* «MÁS DE » mide 278,7 px y «150» 99,7 px a 72 px (Playfair, medido con fontTools) */
            fill="none"
            stroke={ROJO}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={120}
            strokeDashoffset={120 * (1 - tramo(t, T_150 + 0.35, 0.3, 'ligero'))}
          />
        )}
        <Texto x={X0} y={936} t={t} en={T_150 + 0.2} size={24} color={OCRE} familia={fuente.mono}>
          LO QUE COBRABAN EN UN AÑO 150 TRABAJADORES JUNTOS
        </Texto>
        <Texto x={1824} y={1046} t={t} en={T_150 + 0.2} size={17} color={OCRE} familia={fuente.mono} ancla="end">
          CÁLCULO NUESTRO: 30 000 ENTRE 200 · UN MONTONCITO = 200 PESOS
        </Texto>
      </svg>
    </AbsoluteFill>
  );
};
