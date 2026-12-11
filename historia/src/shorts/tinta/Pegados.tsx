import { Img } from 'remotion';
import { mix } from '../../direction/anim';
import { alfa } from '../../estilo/color';
import { TINTA } from './paleta';

/**
 * Lo que se pega en la foja: láminas de R2 (la prueba del lugar), nodos y figuras PNG (el «qué» material), la cortina del
 * paño y la etiqueta de papel. Las imágenes entran como papel pegado con sombra; el movimiento lo pone el código
 * (`direccion_v2.md` §0–§2). Todas con `<Img>` de Remotion, que espera la carga antes de capturar el cuadro.
 */

export type Caja = { x: number; y: number; w: number; h: number };
export type Tira = { src: string; w: number };

/**
 * Lámina pegada: una o varias imágenes en fila (los paneos del recorrido) dentro de una caja, a una altura fija y con el
 * ancho que sale del PNG. `dx` la corre de lado (el pan); `desenfoque` es el desenfoque horizontal de movimiento en px
 * (solo mientras se mueve rápido); `atenua` 0–1 la lleva al 40 % de saturación bajo papel a α 0,35 (SF1, la tinta encima).
 * `sombra`: 'banda' (arriba y abajo, de lado a lado) o 'ventana' (alrededor). `solape`: px en que se funde cada paneo con el
 * anterior (costuras).
 */
export const Lamina: React.FC<{ id: string; caja: Caja; tiras: Tira[]; alto: number; dx?: number; dy?: number; atenua?: number; desenfoque?: number; sombra?: 'banda' | 'ventana'; alfa?: number; solape?: number }> = ({
  id, caja, tiras, alto, dx = 0, dy = 0, atenua = 0, desenfoque = 0, sombra = 'ventana', alfa: a = 1, solape = 0,
}) => {
  if (a <= 0.001) return null;
  const sat = mix(1, 0.4, atenua);
  const blur = desenfoque > 0.3 ? ` url(#${id}-mb)` : '';
  let x = 0;
  return (
    <div style={{
      position: 'absolute', left: caja.x, top: caja.y, width: caja.w, height: caja.h, overflow: 'hidden', opacity: a,
      boxShadow: sombra === 'banda' ? `0 6px 8px -2px ${TINTA.sombra}, 0 -6px 8px -2px ${TINTA.sombra}` : `0 0 0 1px ${alfa(TINTA.tinta, 0.15)}, 0 6px 10px ${TINTA.sombra}`,
    }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={`${id}-mb`} x="-5%" y="0" width="110%" height="100%"><feGaussianBlur stdDeviation={`${desenfoque.toFixed(2)} 0`} /></filter>
      </svg>
      <div style={{ position: 'absolute', left: 0, top: 0, height: alto, transform: `translate(${dx.toFixed(2)}px, ${dy}px)`, filter: `saturate(${sat.toFixed(3)})${blur}` }}>
        {tiras.map((t, i) => {
          const left = i ? x - solape : x;
          x = left + t.w;
          // los paneos no casan en el borde (cielo, cerros y camino corridos): se funden en `solape` px con una máscara fija
          const mascara = i && solape ? `linear-gradient(to right, transparent 0px, black ${solape}px)` : undefined;
          return <Img key={t.src} src={t.src} style={{ position: 'absolute', left, top: 0, width: t.w + 1, height: alto, WebkitMaskImage: mascara, maskImage: mascara }} />;
        })}
      </div>
      {atenua > 0 ? <div style={{ position: 'absolute', inset: 0, background: TINTA.papel, opacity: 0.35 * atenua }} /> : null}
    </div>
  );
};

/**
 * Nodo de proceso o grabado: un PNG con alfa, de un lado fijo (el otro sale del PNG), con su sombra marrón. `gris` 0–1 lo
 * lleva al rastro (en grises, α 1). Entra cayendo un poco con su peso; nada rebota. `halo`: sobre una lámina.
 */
export const Nodo: React.FC<{ src: string; cx: number; cy: number; alto: number; aspecto: number; k?: number; gris?: number; caida?: number; halo?: boolean }> = ({
  src, cx, cy, alto, aspecto, k = 1, gris = 0, caida = 24, halo = false,
}) => {
  if (k <= 0.001) return null;
  const w = alto * aspecto;
  return (
    <Img src={src} style={{
      position: 'absolute', left: cx - w / 2, top: cy - alto / 2 - (1 - k) * caida, width: w, height: alto, opacity: Math.min(1, k * 1.5),
      // sobre una lámina, un halo de papel lo separa del fondo (la tinta va encima de la lámina atenuada, §1)
      filter: `grayscale(${gris.toFixed(3)}) contrast(${mix(1, 0.92, gris).toFixed(3)})${halo ? ` drop-shadow(0 0 6px ${alfa(TINTA.papel, 0.95)}) drop-shadow(0 0 14px ${alfa(TINTA.papel, 0.8)})` : ''} drop-shadow(0 6px 6px ${TINTA.sombra})`,
    }} />
  );
};

/**
 * Figura PNG (gente sin rostro inventado: la recua): una secuencia de cuadros en bucle mientras camina, apoyada en una línea
 * base, con su sombra SVG marrón al 25 % y un vaivén vertical de ≤ 4 px. Solo con la cámara quieta (§2).
 */
export const Figura: React.FC<{ cuadros: string[]; cx: number; base: number; alto: number; aspecto: number; paso: number; vaiven: number; k?: number; espejo?: boolean }> = ({
  cuadros, cx, base, alto, aspecto, paso, vaiven, k = 1, espejo = false,
}) => {
  if (k <= 0.001) return null;
  const w = alto * aspecto;
  const i = ((Math.floor(paso) % cuadros.length) + cuadros.length) % cuadros.length;
  return (
    <div style={{ position: 'absolute', left: cx - w / 2, top: base - alto, width: w, height: alto, opacity: k }}>
      <div style={{ position: 'absolute', left: w * 0.12, right: w * 0.12, bottom: -6, height: 12, borderRadius: '50%', background: TINTA.sombra }} />
      {/* todos los cuadros cargados; se ve uno: así ninguno llega tarde al render */}
      {cuadros.map((c, j) => (
        <Img key={c} src={c} style={{ position: 'absolute', left: 0, top: -vaiven, width: w, height: alto, opacity: j === i ? 1 : 0, transform: espejo ? 'scaleX(-1)' : undefined }} />
      ))}
    </div>
  );
};

/**
 * La cortina del paño (objeto que cruza y tapa, §3·4): una cortina de papel de todo el alto, con pliegues y bordes que no
 * son rectos, que lleva una imagen a su tamaño nativo (sin escalar). `centro` es la x de su eje.
 */
export const Cortina: React.FC<{ id: string; centro: number; ancho: number; imagen?: { src: string; w: number; h: number }; haciaDerecha: boolean }> = ({ id, centro, ancho, imagen, haciaDerecha }) => {
  const x0 = centro - ancho / 2;
  if (x0 > 1100 || x0 + ancho < -20) return null;
  const H = 1920;
  // bordes del paño: ondas suaves fijas (un paño, no una tabla)
  const borde = (x: number, s: number) => {
    const pts: string[] = [];
    for (let y = 0; y <= H; y += 120) pts.push(`${(x + Math.sin(y / 170 + s) * 9).toFixed(1)} ${y}`);
    return pts;
  };
  const izq = borde(0, 0.7), der = borde(ancho, 2.1).reverse();
  const d = `M${izq.join(' L')} L${der.join(' L')} Z`;
  return (
    <div style={{ position: 'absolute', left: x0, top: 0, width: ancho, height: H, pointerEvents: 'none' }}>
      <svg width={ancho} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: `drop-shadow(${haciaDerecha ? -10 : 10}px 0 14px ${TINTA.sombra})` }}>
        <defs>
          <linearGradient id={`${id}-pl`} x1="0" y1="0" x2="1" y2="0">
            {[0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1].map((o, i) => (
              <stop key={o} offset={o} stopColor={i % 2 ? '#e9dfcc' : '#d9ccb3'} />
            ))}
          </linearGradient>
        </defs>
        <path d={d} fill={`url(#${id}-pl)`} stroke={alfa(TINTA.tinta, 0.25)} strokeWidth={2} />
      </svg>
      {imagen ? (
        <Img src={imagen.src} style={{ position: 'absolute', left: (ancho - imagen.w) / 2, top: (H - imagen.h) / 2 - 40, width: imagen.w, height: imagen.h, filter: `drop-shadow(0 8px 8px ${TINTA.sombra})` }} />
      ) : null}
    </div>
  );
};

/**
 * El barrido de una cortina: dónde está su eje en `k` (0–1) y qué parte de la pantalla ya muestra la hoja nueva. La hoja que
 * se va queda delante de la cortina; la que llega, detrás: el corte va oculto bajo el paño.
 */
export const barrido = (k: number, ancho: number, haciaDerecha: boolean) => {
  const desde = -ancho / 2 - 40, hasta = 1080 + ancho / 2 + 40;
  const centro = haciaDerecha ? mix(desde, hasta, k) : mix(hasta, desde, k);
  const c = Math.max(0, Math.min(1080, centro));
  // clip-path: la hoja nueva, del lado por donde ya pasó; la vieja, del lado que todavía no
  const nueva = haciaDerecha ? `inset(0 ${1080 - c}px 0 0)` : `inset(0 0 0 ${c}px)`;
  const vieja = haciaDerecha ? `inset(0 0 0 ${c}px)` : `inset(0 ${1080 - c}px 0 0)`;
  return { centro, nueva, vieja };
};

/** Etiqueta de papel colgada de un objeto con su hilo: caja del texto [x0, x1] × [y0, y1] y punto de donde cuelga. */
export const Etiqueta: React.FC<{ x0: number; x1: number; y0: number; y1: number; ancla: { x: number; y: number }; k?: number; children: React.ReactNode }> = ({ x0, x1, y0, y1, ancla, k = 1, children }) => {
  if (k <= 0.001) return null;
  const pad = 12;
  const ojal = { x: x0 + 2, y: (y0 + y1) / 2 };
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: k }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={`M${ancla.x} ${ancla.y} Q ${(ancla.x + ojal.x) / 2} ${Math.max(ancla.y, ojal.y) + 18} ${ojal.x - 8} ${ojal.y}`} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
        <path
          d={`M${x0 - pad + 18} ${y0 - pad} L${x1 + pad} ${y0 - pad} L${x1 + pad} ${y1 + pad} L${x0 - pad + 18} ${y1 + pad} L${x0 - pad} ${y1 + pad - 18} L${x0 - pad} ${y0 - pad + 18} Z`}
          fill="#f3ead8" stroke={alfa(TINTA.tinta, 0.45)} strokeWidth={2} style={{ filter: `drop-shadow(0 4px 5px ${TINTA.sombra})` }} />
        <circle cx={ojal.x - 2} cy={ojal.y} r={6} fill={TINTA.papel} stroke={alfa(TINTA.tinta, 0.6)} strokeWidth={2} />
      </svg>
      {children}
    </div>
  );
};

/**
 * Ruta de la foja: barra de tinta de 6 px; lo recorrido se enciende, lo que falta queda punteado #7a705c, y cada marca (disco
 * de r 10) se llena al pasar. `k` 0–1 es lo encendido de x0 a x1.
 */
export const Ruta: React.FC<{ x0: number; x1: number; y: number; marcas: number[]; k: number }> = ({ x0, x1, y, marcas, k }) => {
  const xk = mix(x0, x1, k);
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={TINTA.apagado} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
      {k > 0.001 ? <line x1={x0} x2={xk} y1={y} y2={y} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" /> : null}
      {marcas.map((m) => {
        const encendida = xk >= m - 0.5;
        return <circle key={m} cx={m} cy={y} r={10} fill={encendida ? TINTA.tinta : TINTA.papel} stroke={encendida ? TINTA.tinta : TINTA.apagado} strokeWidth={encendida ? 2 : 5} />;
      })}
    </svg>
  );
};
