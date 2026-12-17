/**
 * sh01 · piezas comunes del animatic (lienzo de pantalla 1080 × 1920; la composición lo reduce a 540 × 960).
 * Estilo: el de sh03 (`sh03v3/personajes2/`): masas planas de un valor, un contorno de tinta, el rojo solo para el corrector.
 */
import { tramo, mix, clamp } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { FiguraPlana, FONDO2, Personaje2 } from '../sh03v3/personajes2/Personaje2';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from '../sh03v3/personajes2/elenco';
import { espejar2, type Pieza, type Rig } from '../sh03v3/personajes2/figura';
import { medidaRotulo, RotuloSvg } from '../sh03v3/personajes2/Rotulo2';

export const W = 1080;
export const H = 1920;
export const OCRE = FONDO2.ocre;
export const PLATA = '#A9B3B9';
export const MERCURIO = '#C9D1D6';

/** Fondo plano de un plano: el ocre para las personas, el papel para mapas y libros. */
export const Fondo: React.FC<{ color?: string }> = ({ color = OCRE }) => <rect x={0} y={0} width={W} height={H} fill={color} />;

/** Texto que se escribe de izquierda a derecha (k de 0 a 1). Nunca se deforma. */
export const Texto: React.FC<{
  x: number; y: number; texto: string; k?: number; tam?: number; color?: string; familia?: string; ancla?: 'start' | 'middle' | 'end'; peso?: number; halo?: string;
}> = ({ x, y, texto, k = 1, tam = 44, color = TINTA.tinta, familia = fuente.maquina, ancla = 'middle', peso, halo }) => {
  if (k <= 0.002) return null;
  const n = Math.round(texto.length * clamp(k));
  return (
    <text x={x} y={y} fontFamily={familia} fontSize={tam} fill={color} textAnchor={ancla} fontWeight={peso}
      stroke={halo} strokeWidth={halo ? tam / 4 : undefined} strokeLinejoin="round" paintOrder={halo ? 'stroke' : undefined}>
      {texto.slice(0, n)}
    </text>
  );
};

/**
 * La ficha a máquina de la serie: papel claro, contorno de tinta y el cuadrito rojo del corrector. Hasta 3 líneas.
 * Entra a partir de `desde` (segundos estimados) y se escribe en ~0,6 s.
 */
export const Ficha: React.FC<{ t: number; desde: number; x: number; y: number; lineas: string[]; ancho?: number; tam?: number; sale?: number }> = ({
  t, desde, x, y, lineas, ancho = 900, tam = 40, sale = Infinity,
}) => {
  const k = tramo(t, desde, 0.35, 'ligero');
  const ks = tramo(t, sale, 0.3, 'natural');
  if (k <= 0.002 || ks >= 0.999) return null;
  const alto = lineas.length * tam * 1.35 + tam * 0.9;
  return (
    <g opacity={(1 - ks) * k} transform={`translate(${x - ancho / 2} ${y + (1 - k) * 18})`}>
      <rect x={0} y={0} width={ancho} height={alto} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} rx={6} />
      <rect x={20} y={20} width={22} height={22} fill={TINTA.rojo} />
      {lineas.map((l, i) => (
        <Texto key={i} x={62} y={tam * 1.2 + i * tam * 1.35} texto={l} ancla="start" tam={i === 0 ? tam : tam * 0.82}
          k={tramo(t, desde + 0.15 + i * 0.25, 0.5, 'natural')} />
      ))}
    </g>
  );
};

/** Un rótulo corto sobre el dibujo (palabra clave, cifra o concepto). */
export const Rotulo: React.FC<{ t: number; desde: number; x: number; y: number; texto: string; tam?: number; color?: string; fondo?: string; sale?: number }> = ({
  t, desde, x, y, texto, tam = 52, color = TINTA.tinta, fondo = TINTA.luz, sale = Infinity,
}) => {
  const k = tramo(t, desde, 0.5, 'natural');
  const ks = tramo(t, sale, 0.3, 'natural');
  if (k <= 0.002 || ks >= 0.999) return null;
  const ancho = texto.length * tam * 0.62 + tam;
  return (
    <g opacity={1 - ks}>
      <rect x={x - ancho / 2} y={y - tam * 1.05} width={ancho} height={tam * 1.5} fill={fondo} stroke={TINTA.tinta} strokeWidth={4} rx={4} opacity={clamp(k * 2)} />
      <Texto x={x} y={y} texto={texto} tam={tam} k={k} color={color} />
    </g>
  );
};

/** Subrayado de corrector, en rojo, que se traza (k). */
export const Subraya: React.FC<{ x0: number; x1: number; y: number; k: number }> = ({ x0, x1, y, k }) =>
  k > 0.002 ? <path d={`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 8} ${mix(x0, x1, k)} ${y - 2}`} fill="none" stroke={TINTA.rojo} strokeWidth={10} strokeLinecap="round" /> : null;

/** Una moneda de perfil plano (disco con canto). */
export const Moneda: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 30 }) => (
  <g>
    <ellipse cx={x} cy={y + r * 0.18} rx={r} ry={r * 0.42} fill={TINTA.sombra} stroke={TINTA.tinta} strokeWidth={4} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.42} fill={PLATA} stroke={TINTA.tinta} strokeWidth={4} />
  </g>
);

/** Columna de monedas apiladas, de `alto` px; `k` = cuánto está llena. */
export const Columna: React.FC<{ x: number; base: number; alto: number; k: number; r?: number; contorno?: boolean }> = ({ x, base, alto, k, r = 46, contorno }) => {
  const paso = r * 0.36;
  const n = Math.floor((alto * clamp(k)) / paso);
  return (
    <g>
      {contorno ? <rect x={x - r - 6} y={base - alto - r * 0.4} width={2 * r + 12} height={alto + r * 0.8} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="14 12" rx={8} /> : null}
      {Array.from({ length: n }, (_, i) => <Moneda key={i} x={x} y={base - i * paso} r={r} />)}
    </g>
  );
};

/** Barra de plata (lingote trapezoidal visto de tres cuartos). */
export const Barra: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    <path d="M-80 20L-60 -20H60L80 20Z" fill={PLATA} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-80 20H80V34H-80Z" fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-40 -8H30" stroke={TINTA.luz} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Frasco de mercurio (el azogue se transportaba en recipientes cerrados; aquí, un frasco genérico con el sello del rey). */
export const Frasco: React.FC<{ x: number; y: number; s?: number; sello?: boolean }> = ({ x, y, s = 1, sello = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-34 -50H34V40Q34 56 18 56H-18Q-34 56 -34 40Z" fill={MERCURIO} stroke={TINTA.tinta} strokeWidth={5} />
    <rect x={-14} y={-68} width={28} height={18} fill={TINTA.sombra} stroke={TINTA.tinta} strokeWidth={5} />
    {sello ? <circle cx={0} cy={6} r={14} fill={TINTA.rojo} stroke={TINTA.tinta} strokeWidth={3} /> : null}
  </g>
);

/** Libro de cuentas cerrado, visto de frente (lomo abajo). */
export const LibroCuentas: React.FC<{ x: number; y: number; s?: number; punteado?: boolean }> = ({ x, y, s = 1, punteado }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-90} y={-120} width={180} height={240} rx={8} fill={punteado ? 'none' : '#8E6A46'} stroke={TINTA.tinta} strokeWidth={punteado ? 5 : 6} strokeDasharray={punteado ? '16 14' : undefined} />
    {!punteado ? <rect x={-70} y={-80} width={140} height={44} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} /> : null}
  </g>
);

/** Corona del rey (simple, para el monopolio y el tesoro). */
export const Corona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-90 40L-100 -40L-50 0L0 -60L50 0L100 -40L90 40Z" fill="#C9A34A" stroke={TINTA.tinta} strokeWidth={6} />
    <rect x={-92} y={40} width={184} height={30} fill="#C9A34A" stroke={TINTA.tinta} strokeWidth={6} />
  </g>
);

/** La mesa del gobernador, frontal: tablero y cajón. `abre` de 0 a 1 saca el cajón (vacío). */
export const Mesa: React.FC<{ y?: number; abre?: number; cajon?: boolean }> = ({ y = 1300, abre = 0, cajon = true }) => (
  <g strokeLinejoin="round">
    <rect x={-20} y={y} width={W + 40} height={46} fill="#8E6A46" stroke={TINTA.tinta} strokeWidth={6} />
    <rect x={40} y={y + 46} width={W - 80} height={H - y - 46} fill="#6E5236" stroke={TINTA.tinta} strokeWidth={6} />
    {cajon ? (
      <g>
        <rect x={340} y={y + 90 + abre * 60} width={400} height={150 + abre * 80} fill={abre > 0.05 ? TINTA.sombra : '#7C5D3F'} stroke={TINTA.tinta} strokeWidth={6} />
        <rect x={340 - abre * 30} y={y + 90 + abre * 140} width={400 + abre * 60} height={150} fill="#7C5D3F" stroke={TINTA.tinta} strokeWidth={6} />
        <circle cx={540} cy={y + 165 + abre * 140} r={14} fill={TINTA.tinta} />
      </g>
    ) : null}
  </g>
);

/**
 * Persona real sin retrato verificado: SILUETA, nunca una cara inventada (biblia §13). `marco` agrega el recuadro de retrato
 * pendiente (Ulloa: el óleo de Commons espera su licencia).
 */
export const Silueta: React.FC<{ tipo: Tipo2; x: number; y: number; s?: number; mira?: 1 | -1; pose?: string; marco?: boolean; op?: number }> = ({
  tipo, x, y, s = 1, mira = 1, pose = 'quieto', marco, op = 1,
}) => (
  <g opacity={op}>
    {marco ? (
      <g>
        <rect x={x - 330 * s} y={y - 420 * s} width={660 * s} height={1000 * s} fill={TINTA.papel} stroke={TINTA.tinta} strokeWidth={8} rx={10} />
        <Texto x={x} y={y + 620 * s} texto="retrato pendiente de licencia" tam={26} color={TINTA.sombra} />
      </g>
    ) : null}
    {marco ? (
      <defs>
        <clipPath id={`marco-${tipo}-${Math.round(x)}`}><rect x={x - 330 * s} y={y - 420 * s} width={660 * s} height={1000 * s} rx={10} /></clipPath>
      </defs>
    ) : null}
    <g clipPath={marco ? `url(#marco-${tipo}-${Math.round(x)})` : undefined}>
      <Personaje2 tipo={tipo} pose={pose} x={x} y={y} s={s} mira={mira} silueta />
    </g>
    {marco ? <rect x={x - 330 * s} y={y - 420 * s} width={660 * s} height={1000 * s} fill="none" stroke={TINTA.tinta} strokeWidth={8} rx={10} /> : null}
  </g>
);

/** Figura genérica del elenco (no es una persona real): con cara, del estilo aprobado. */
export const Figura: React.FC<{ tipo: Tipo2; x: number; y: number; s?: number; mira?: 1 | -1; pose?: string; monedas?: number; entero?: boolean }> = ({
  tipo, x, y, s = 1, mira = 1, pose = 'quieto', monedas, entero,
}) => <Personaje2 tipo={tipo} pose={pose} x={x} y={y} s={s} mira={mira} opciones={{ monedas, entero }} />;

/** La regla de tinta de la serie: 1696 a 1784 con un punto en el año del short (solo un dato: el año). */
export const ReglaTinta: React.FC<{ t: number; entra: number; sale: number; y?: number; cierra?: number }> = ({ t, entra, sale, y = 300, cierra = Infinity }) => {
  const k = tramo(t, entra, 0.7, 'solemne');
  const ks = tramo(t, sale, 0.6, 'natural');
  if (k <= 0.002 || ks >= 0.999) return null;
  const x0 = 140;
  const x1 = 940;
  const xa = mix(x0, x1, (1758 - 1696) / (1784 - 1696));
  const kc = tramo(t, cierra, 0.4, 'tenso');
  return (
    <g opacity={1 - ks}>
      <path d={`M${x0} ${y}H${mix(x0, x1, k)}`} stroke={TINTA.tinta} strokeWidth={7} strokeLinecap="round" />
      <Texto x={x0} y={y + 58} texto="1696" tam={34} k={k} />
      <Texto x={x1} y={y + 58} texto="1784" tam={34} k={tramo(t, entra + 0.5, 0.3)} />
      <circle cx={xa} cy={y} r={20 * tramo(t, entra + 0.5, 0.3, 'tenso')} fill={TINTA.rojo} stroke={TINTA.tinta} strokeWidth={4} />
      <Texto x={xa} y={y - 40} texto="1758" tam={48} k={tramo(t, entra + 0.6, 0.4)} />
      {kc > 0.002 ? <circle cx={xa} cy={y} r={34} fill="none" stroke={TINTA.tinta} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kc} /> : null}
    </g>
  );
};

/* ───────── V1b (Karma, 17-dic: «mejores gráficos, como en el video más avanzado»): las piezas de sh03 con su estilo pulido ───────── */

/**
 * Persona del elenco a color, de medio cuerpo. `sinRostro`: persona REAL sin retrato verificado (Ulloa, Vega) o sin nombre en
 * la fuente («las más altas autoridades»): se quitan los rasgos (la pieza `cara` y el bigote) y la cabeza queda en sombra. Así
 * no se inventa ninguna cara (biblia §13) y el personaje conserva la ropa, las manos y el gesto del estilo aprobado.
 */
export const Persona: React.FC<{
  tipo: Tipo2; x: number; y: number; s?: number; mira?: 1 | -1; pose?: string | Rig; sinRostro?: boolean; opciones?: Opciones2; op?: number; sombra?: number;
}> = ({ tipo, x, y, s = 1, mira = 1, pose = 'quieto', sinRostro, opciones, op = 1, sombra = 0.5 }) => {
  const rig = typeof pose === 'string' ? rigDe2(tipo, pose) : pose;
  let f = figura2(tipo, rig, opciones);
  if (sinRostro) {
    const ps: Pieza[] = [];
    for (const p of f.piezas) {
      if (p.nombre === 'cara' || p.nombre === 'bigote') continue;
      ps.push(p);
      if (p.nombre === 'cabeza') ps.push({ nombre: 'sombraRostro', valor: 'tinta', formas: p.formas, sinContorno: true, opacidad: sombra });
    }
    f = { ...f, piezas: ps };
  }
  if (mira < 0) f = espejar2(f);
  return (
    <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
      <FiguraPlana fig={f} />
    </g>
  );
};

/** Dónde queda un ancla de la figura (mano, palma, cabeza) en pantalla, para que un objeto llegue a ella. */
export const anclaDe = (tipo: Tipo2, pose: string, nombre: string, x: number, y: number, s = 1, mira: 1 | -1 = 1): [number, number] => {
  const f = figura2(tipo, rigDe2(tipo, pose));
  const a = f.anclas[nombre] ?? [0, 0];
  return [x + mira * a[0] * s, y + a[1] * s];
};

/** Rótulo del estilo aprobado (`RotuloSvg`: tira clara, dato en negrita, hilo al ancla), centrado en x y que aparece en `desde`. */
/**
 * ÁREA SEGURA (METODO_SHORTS §3, 2026-12-17): los rótulos van dentro de x 96–936 / y 216–1500 (en 1080 × 1920). Dentro de esa
 * área, las franjas de arriba (216–256) y de abajo (1460–1500) son de la marca de agua «Ni Medio Peso» (`KitSh01`), así que el
 * rótulo se encierra en x 96–936 / y 264–1456. Si es más ancho que 840 px, se achica entero (los dos cuerpos a la vez); el hilo
 * sigue llegando a su ancla.
 */
export const SEGURA = { x0: 96, x1: 936, y0: 264, y1: 1456 } as const;
export const Rot: React.FC<{ t: number; desde: number; x: number; y: number; texto: string; linea2?: string; ancla?: [number, number]; sale?: number }> = ({
  t, desde, x, y, texto, linea2, ancla, sale = Infinity,
}) => {
  const k = tramo(t, desde, 0.35, 'natural') * (1 - tramo(t, sale, 0.3));
  if (k <= 0.002) return null;
  const { w, h } = medidaRotulo(texto, linea2);
  const s = Math.min(1, (SEGURA.x1 - SEGURA.x0) / w);
  const x0 = clamp(x - (w * s) / 2, SEGURA.x0, SEGURA.x1 - w * s);
  const y0 = clamp(y, SEGURA.y0, SEGURA.y1 - h * s);
  // el ancla, en las coordenadas del rótulo sin escalar
  const a: [number, number] | undefined = ancla ? [x0 + (ancla[0] - x0) / s, y0 + (ancla[1] - y0) / s] : undefined;
  return (
    <g transform={`translate(0 ${(1 - k) * 14}) translate(${x0} ${y0}) scale(${s}) translate(${-x0} ${-y0})`}>
      <RotuloSvg x={x0} y={y0} texto={texto} linea2={linea2} ancla={a} opacidad={k} />
    </g>
  );
};

/** Sombra de contacto bajo lo que se apoya (del estilo pulido de sh03). */
export { SombraContacto, Liso, MuroMesa, FondoSalon, DefsPulido } from '../sh03v3/planos/fondos';
export { FONDO3, tono } from '../sh03v3/Lima';
