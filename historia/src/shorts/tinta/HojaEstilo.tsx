/**
 * Hoja de estilo de tinta de la serie (Vuelta S del flujo v2). Tres cuadros fijos de 1080 × 1920 para que Karma decida
 * si la tinta y las láminas de R2 «parecen del mismo libro»:
 *   1 · la carta (valores, grosores, luz, pluma, rojo y rejilla 9:16);
 *   2 · la piña de tinta junto a su lámina, en color, en grises y a tamaño de celular;
 *   3 · el mapa de tinta junto a su lámina, igual.
 * Son hojas de revisión, no cuadros de un short: usan el ancho completo.
 */
import { AbsoluteFill, Img } from 'remotion';
import { FiltroTinta } from '../../components/graficos/svg';
import { compartido, delVideo } from '../../estilo/recursos';
import { fuente } from '../../estilo/fuentes';
import { contraste, GROSOR, gris, LUZ, PLUMA, REJILLA, TINTA } from './estilo';
import { DefsPluma, GROSORES, SombraContacto } from './Pluma';
import { MapaTinta, type LugarTinta } from './piezas/MapaTinta';
import { PinaTinta } from './piezas/PinaTinta';

const LAMINA_PINA = compartido('imagenes/expediente/escenarios/mineria/pina-esponjosa.png');
const LAMINA_MAPA = delVideo('005-la-plata-y-el-mercurio', 'imagenes/higgsfield/mapas/mapa-virreinato-peru.jpg');
/** La lámina del mapa es equirrectangular: lon −92…−53, lat 4,25…−25 sobre 3312 × 2480 (INVENTARIO §1). */
const LAMINA_MAPA_GEO = { o: -92, e: -53, n: 4.25, s: -25, w: 3312, h: 2480 };
const ENC: [number, number, number, number] = [-81, -20, -68, -4];
const LUGARES: LugarTinta[] = [
  { nombre: 'Lima', lon: -77.04, lat: -12.05, lado: 'izq' },
  { nombre: 'Huancavelica', lon: -74.97, lat: -12.79, principal: true },
];
/** Caja del mapa de tinta en su escala de short (Mercator, 13° de ancho). */
const MAPA = { w: 840, h: 1060 };

const Titulo: React.FC<{ y: number; a: string; b: string }> = ({ y, a, b }) => (
  <div style={{ position: 'absolute', left: 60, top: y, right: 60 }}>
    <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 56, color: TINTA.tinta, lineHeight: 1.1 }}>{a}</div>
    <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 36, color: TINTA.sombra, marginTop: 8 }}>{b}</div>
  </div>
);

const Seccion: React.FC<{ x: number; y: number; texto: string }> = ({ x, y, texto }) => (
  <div style={{ position: 'absolute', left: x, top: y, fontFamily: fuente.imprenta, fontSize: 34, letterSpacing: 2, color: TINTA.tinta }}>
    {texto}
  </div>
);

const Nota: React.FC<{ x: number; y: number; w: number; texto: string; centro?: boolean }> = ({ x, y, w, texto, centro }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: fuente.libro, fontSize: 30, lineHeight: 1.2, color: TINTA.sombra, textAlign: centro ? 'center' : 'left' }}>
    {texto}
  </div>
);

/* ───────────────────────── hoja 1 · la carta ───────────────────────── */

const VALORES: { nombre: string; hex: string; uso: string }[] = [
  { nombre: 'papel', hex: TINTA.papel, uso: 'fondo entregado' },
  { nombre: 'luz', hex: TINTA.luz, uso: 'cara a la luz' },
  { nombre: 'medio', hex: TINTA.medio, uso: 'cara que gira, mar' },
  { nombre: 'sombra', hex: TINTA.sombra, uso: 'sombra, contacto, citas' },
  { nombre: 'tinta', hex: TINTA.tinta, uso: 'silueta, rótulos' },
  { nombre: 'rojo', hex: TINTA.rojo, uso: 'solo corrector y culpa' },
];

/** Bloque de muestra: tres caras con los tres valores, aristas de 4, silueta de 8 y sombra de contacto. */
const Bloque: React.FC = () => {
  const id = 'hoja-bloque';
  // prisma visto desde arriba a la izquierda: tapa (luz), cara izquierda (medio), cara derecha (sombra)
  const A = [60, 120], B = [230, 60], C = [400, 120], D = [230, 180], E = [60, 300], F = [230, 360], G = [400, 300];
  const p = (...q: number[][]) => 'M' + q.map(([x, y]) => `${x} ${y}`).join('L') + 'Z';
  return (
    <svg width={460} height={420} viewBox="0 0 460 420">
      <defs><DefsPluma id={id} /></defs>
      <SombraContacto id={id} x0={60} x1={400} y={356} />
      <path d={p(A, B, C, D)} fill={TINTA.luz} />
      <path d={p(A, D, F, E)} fill={TINTA.medio} />
      <path d={p(D, C, G, F)} fill={TINTA.sombra} />
      <g filter={`url(#${id}-pluma)`} fill="none" stroke={TINTA.tinta} strokeLinejoin="round" strokeLinecap="round">
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 1) / 12;
          return <path key={i} d={`M${D[0] + (C[0] - D[0]) * t} ${D[1] + (C[1] - D[1]) * t}L${F[0] + (G[0] - F[0]) * t} ${F[1] + (G[1] - F[1]) * t}`} strokeWidth={GROSOR.achurado} opacity={0.55} />;
        })}
        <path d={`M${A[0]} ${A[1]}L${D[0]} ${D[1]}L${C[0]} ${C[1]}M${D[0]} ${D[1]}L${F[0]} ${F[1]}`} strokeWidth={GROSOR.arista} />
        <path d={p(A, B, C, G, F, E)} strokeWidth={GROSOR.silueta} />
      </g>
      {/* de dónde viene la luz */}
      <g stroke={TINTA.sombra} strokeWidth={3} fill={TINTA.sombra}>
        <line x1={20} y1={14} x2={20 - LUZ.dir[0] * 60} y2={14 - LUZ.dir[1] * 60} />
        <path d={`M${20 - LUZ.dir[0] * 72} ${14 - LUZ.dir[1] * 72}l-16 -2l8 -12z`} stroke="none" />
      </g>
    </svg>
  );
};

/** El mismo trazo sin y con la textura de pluma. */
const Trazo: React.FC<{ pluma: boolean }> = ({ pluma }) => (
  <svg width={440} height={170} viewBox="0 0 440 170">
    <defs><FiltroTinta id="hoja-pluma" fuerza={PLUMA.fuerza} /></defs>
    <g filter={pluma ? 'url(#hoja-pluma)' : undefined} fill="none" stroke={TINTA.tinta} strokeLinecap="round">
      <path d="M20 120C90 20 170 30 220 90S350 160 420 40" strokeWidth={GROSOR.silueta} />
      <path d="M30 150C120 110 260 150 410 110" strokeWidth={GROSOR.arista} />
      <path d="M60 60h60M70 72h60M80 84h60" strokeWidth={GROSOR.achurado} />
    </g>
  </svg>
);

/** La rejilla 9:16 en miniatura (escala 0,22). */
const RejillaMini: React.FC = () => {
  const k = 0.22;
  const R = REJILLA;
  const s = R.segura;
  return (
    <svg width={R.ancho * k} height={R.alto * k} viewBox={`0 0 ${R.ancho} ${R.alto}`}>
      <rect width={R.ancho} height={R.alto} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={8} />
      <rect x={0} y={R.bandas.mundo[0]} width={R.ancho} height={R.bandas.mundo[1] - R.bandas.mundo[0]} fill={TINTA.medio} opacity={0.45} />
      {R.columnas.map(([a, b]) => <rect key={a} x={a} y={s.y0} width={b - a} height={s.y1 - s.y0} fill={TINTA.medio} opacity={0.35} />)}
      {[R.bandas.cabecera, R.bandas.libro, R.bandas.subtitulo].map(([a, b]) => <rect key={a} x={s.x0} y={a} width={s.x1 - s.x0} height={b - a} fill={TINTA.sombra} opacity={0.55} />)}
      <rect x={s.x0} y={s.y0} width={s.x1 - s.x0} height={s.y1 - s.y0} fill="none" stroke={TINTA.rojo} strokeWidth={10} />
      <line x1={R.eje} y1={s.y0} x2={R.eje} y2={s.y1} stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="20 16" />
    </svg>
  );
};

const Carta: React.FC = () => (
  <>
    <Titulo y={70} a="Hoja de estilo de tinta" b="Shorts del Ep. 1 · Vuelta S · src/shorts/tinta/estilo.ts" />
    <Seccion x={60} y={250} texto="VALORES · GRIS 0–255 · CONTRASTE CON EL PAPEL" />
    {VALORES.map((v, i) => (
      <div key={v.nombre} style={{ position: 'absolute', left: 60 + (i % 3) * 330, top: 310 + Math.floor(i / 3) * 150, display: 'flex', gap: 18 }}>
        <div style={{ width: 110, height: 110, background: v.hex, border: `3px solid ${TINTA.tinta}` }} />
        <div style={{ fontFamily: fuente.libro, fontSize: 30, lineHeight: 1.18, color: TINTA.tinta }}>
          <div style={{ fontWeight: 700 }}>{v.nombre}</div>
          <div>{v.hex}</div>
          <div style={{ color: TINTA.sombra }}>gris {gris(v.hex)} · {contraste(v.hex, TINTA.papel).toFixed(2).replace('.', ',')}</div>
        </div>
      </div>
    ))}
    <Nota x={60} y={612} w={960} texto="Entre valores vecinos, ≥ 54 niveles de gris. El rojo (93) cae en el gris de la sombra (90): nunca va pegado a la sombra y siempre lleva una forma que lo nombra." />

    <Seccion x={60} y={720} texto="TRES GROSORES" />
    {GROSORES.map((g, i) => (
      <div key={g.nombre} style={{ position: 'absolute', left: 60, top: 780 + i * 82 }}>
        <svg width={170} height={30}><line x1={4} y1={15} x2={166} y2={15} stroke={TINTA.tinta} strokeWidth={g.px} strokeLinecap="round" /></svg>
        <span style={{ position: 'absolute', left: 190, top: -6, width: 420, fontFamily: fuente.libro, fontSize: 30, color: TINTA.tinta, lineHeight: 1.15 }}>
          <b>{g.px} px · {g.nombre}</b><br /><span style={{ color: TINTA.sombra }}>{g.nota}</span>
        </span>
      </div>
    ))}

    <Seccion x={700} y={720} texto="REJILLA 9:16" />
    <div style={{ position: 'absolute', left: 700, top: 780 }}><RejillaMini /></div>
    <Nota x={700} y={1214} w={330} texto="área segura x 96–936 · y 216–1500 (rojo); 4 columnas de 192; mundo 480–1296" />

    <Seccion x={60} y={1050} texto="UNA LUZ · SOMBRA DE CONTACTO" />
    <div style={{ position: 'absolute', left: 60, top: 1110 }}><Bloque /></div>
    <Nota x={60} y={1520} w={560} texto="Luz arriba a la izquierda, como en los grabados de R2. Tapa en luz, cara izquierda en medio, cara derecha en sombra; la sombra de contacto cae abajo a la derecha." />

    <Seccion x={60} y={1660} texto="PLUMA" />
    <div style={{ position: 'absolute', left: 60, top: 1700 }}><Trazo pluma={false} /></div>
    <div style={{ position: 'absolute', left: 560, top: 1700 }}><Trazo pluma /></div>
    <Nota x={60} y={1862} w={440} centro texto="sin filtro" />
    <Nota x={560} y={1862} w={440} centro texto={`FiltroTinta, fuerza ${String(PLUMA.fuerza).replace('.', ',')}`} />
  </>
);

/* ───────────────────────── hojas 2 y 3 · lámina junto a tinta ───────────────────────── */

const ANCHO = 460;

/** Recorte de la lámina del mapa al mismo encuadre que la tinta. */
const LaminaMapa: React.FC<{ ancho: number }> = ({ ancho }) => {
  const G = LAMINA_MAPA_GEO;
  const x0 = ((ENC[0] - G.o) / (G.e - G.o)) * G.w, x1 = ((ENC[2] - G.o) / (G.e - G.o)) * G.w;
  const y0 = ((G.n - ENC[3]) / (G.n - G.s)) * G.h, y1 = ((G.n - ENC[1]) / (G.n - G.s)) * G.h;
  const k = ancho / (x1 - x0);
  return (
    <div style={{ position: 'relative', width: ancho, height: (y1 - y0) * k, overflow: 'hidden' }}>
      <Img src={LAMINA_MAPA} style={{ position: 'absolute', left: -x0 * k, top: -y0 * k, width: G.w * k, height: G.h * k }} />
    </div>
  );
};

const MapaTintaA: React.FC<{ ancho: number; id: string }> = ({ ancho, id }) => {
  const k = ancho / MAPA.w;
  return (
    <div style={{ width: ancho, height: MAPA.h * k, overflow: 'hidden' }}>
      <div style={{ transform: `scale(${k})`, transformOrigin: '0 0' }}>
        <MapaTinta id={id} w={MAPA.w} h={MAPA.h} encuadre={ENC} lugares={LUGARES} />
      </div>
    </div>
  );
};

const Par: React.FC<{
  pieza: 'pina' | 'mapa';
  titulo: [string, string];
  notas: [string, string];
}> = ({ pieza, titulo, notas }) => {
  const lamina = (a: number) => pieza === 'pina'
    ? <Img src={LAMINA_PINA} style={{ width: a, display: 'block' }} />
    : <LaminaMapa ancho={a} />;
  const tinta = (a: number, id: string) => pieza === 'pina'
    // la caja de la piña de tinta tiene aire para la sombra: 520 de caja = 460 de piña
    ? <div style={{ marginLeft: -a * (30 / 460), marginTop: -a * (24 / 460) }}><PinaTinta id={id} ancho={a * (520 / 460)} /></div>
    : <MapaTintaA ancho={a} id={id} />;
  // en el celular (360 px de ancho), un objeto de 460 px del lienzo mide 153
  const cel = Math.round((ANCHO * 360) / 1080);
  const altoFila = pieza === 'pina' ? 540 : 600;
  return (
    <>
      <Titulo y={60} a={titulo[0]} b={titulo[1]} />
      <Seccion x={60} y={250} texto="LÁMINA DE R2" />
      <Seccion x={560} y={250} texto="TINTA DE CÓDIGO" />
      <div style={{ position: 'absolute', left: 60, top: 310 }}>{lamina(ANCHO)}</div>
      <div style={{ position: 'absolute', left: 560, top: 310 }}>{tinta(ANCHO, `h-${pieza}-a`)}</div>

      <Seccion x={60} y={330 + altoFila} texto="EN GRISES" />
      <div style={{ position: 'absolute', left: 60, top: 390 + altoFila, filter: 'grayscale(1)' }}>{lamina(ANCHO * 0.62)}</div>
      <div style={{ position: 'absolute', left: 560, top: 390 + altoFila, filter: 'grayscale(1)' }}>{tinta(ANCHO * 0.62, `h-${pieza}-g`)}</div>

      <Seccion x={60} y={1340} texto={`EN EL CELULAR · ${cel} PX`} />
      <div style={{ position: 'absolute', left: 60, top: 1400 }}>{lamina(cel)}</div>
      <div style={{ position: 'absolute', left: 260, top: 1400 }}>{tinta(cel, `h-${pieza}-c`)}</div>
      <Nota x={500} y={1400} w={520} texto={notas[0]} />
      <Nota x={60} y={1700} w={960} texto={notas[1]} />
    </>
  );
};

export const HojaEstilo: React.FC<{ hoja: 1 | 2 | 3 }> = ({ hoja }) => (
  <AbsoluteFill style={{ background: TINTA.papel }}>
    {hoja === 1 && <Carta />}
    {hoja === 2 && (
      <Par pieza="pina" titulo={['¿Del mismo libro? · la piña', 'Misma luz, mismo valor de fondo, mismo punteado de esponja']}
        notas={['Silueta 6/10, tres valores, achurado de contorno, poros Pareto con labio de luz, sombra de contacto.',
          'Pregunta para Karma: ¿la piña de tinta y la lámina pueden alternarse en un short sin que se note que cambia de mano?']} />
    )}
    {hoja === 3 && (
      <Par pieza="mapa" titulo={['¿Del mismo libro? · el mapa', 'Costa de Natural Earth 1:10m, sin fronteras ni cordillera']}
        notas={['Mar achurado en horizontal y líneas de agua, como en la lámina. Rojo solo en Huancavelica.',
          'La lámina es equirrectangular y la tinta Mercator: a esta latitud difieren 3 % en el alto. La cordillera de la lámina es invención del modelo (ARB2-5): la tinta no la copia.']} />
    )}
  </AbsoluteFill>
);
