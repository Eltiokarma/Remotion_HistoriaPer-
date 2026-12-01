import type { CSSProperties, ReactNode } from 'react';
import { Img } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import type { Peso } from '../../direction/easings';
import { fuente } from '../../estilo/fuentes';
import { compartido } from '../../estilo/recursos';
import { ALTURA, sombraCaja, sombraSilueta } from './sombras';

/**
 * El corcho de la evidencia (DIRECCION_EXPEDIENTE §1): tablero, chinches, hilo y piezas clavadas. Todo en coordenadas
 * de un «mundo» (px, el tablero a escala 1 mide `ancho` × `alto`); la cámara la mueve quien lo usa (`camaraCorcho`).
 *
 * Recursos: corcho, chinches y cartulinas de Higgsfield en `public/compartido/imagenes/expediente/corcho/`
 * (laboratorio/muestras/18-expediente/RECURSOS.md). Si se quiere el corcho sin archivo, `textura: null` lo dibuja con
 * ruido (feTurbulence), más plano pero sin dependencias.
 */

export const RUTAS_EXPEDIENTE = {
  corcho: 'imagenes/expediente/corcho/corcho-fondo-1920.jpg',
  chinche: (c: ColorChinche) => `imagenes/expediente/corcho/chinches/chinche-${c}.png`,
  cartulina: 'imagenes/expediente/corcho/papeles/cartulina-a.png',
  cartulinaB: 'imagenes/expediente/corcho/papeles/cartulina-b.png',
  nota: 'imagenes/expediente/corcho/papeles/nota-amarilla.png',
} as const;

export type ColorChinche = 'ocre' | 'verde' | 'azul' | 'crema' | 'negra' | 'roja';

/** Tinta de las cartulinas y notas (sobre el papel blanco da ≥ 12:1). */
export const TINTA = '#231a12';

// --- cámara -------------------------------------------------------------------------------------------------

export type Toma = { en: number; dura: number; x: number; y: number; escala: number; peso?: Peso };

/** Dónde mira la cámara en `t`: centro del mundo y escala, encadenando las tomas (cada una parte de la anterior). */
export const camaraCorcho = (t: number, inicio: { x: number; y: number; escala: number }, tomas: Toma[]) => {
  let { x, y, escala } = inicio;
  for (const m of tomas) {
    const k = tramo(t, m.en, m.dura, m.peso ?? 'pesado');
    // la escala se interpola en logaritmo: un acercamiento de ×1 a ×5 avanza parejo, no se precipita al final
    x = mix(x, m.x, k); y = mix(y, m.y, k); escala = Math.exp(mix(Math.log(escala), Math.log(m.escala), k));
  }
  return { x, y, escala, transform: `translate(960px, 540px) scale(${escala}) translate(${-x}px, ${-y}px)` };
};

// --- tablero ------------------------------------------------------------------------------------------------

/** Zona de lectura del corcho, en coordenadas del tablero (dentro del marco). */
export type ZonaLectura = { x: number; y: number; ancho: number; alto: number; /** borde difuminado, px */ borde?: number };

/**
 * Corcho «liso» detrás de la lectura (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §13): la misma textura desenfocada,
 * con menos contraste y un poco más oscura. Sigue leyéndose como corcho, pero las vetas dejan de competir con las flechas
 * finas y con los rótulos. Medido en laboratorio/muestras/18-expediente/INFORME.md («Ajustes aprobados»).
 */
const FILTRO_CORCHO = 'contrast(0.72) brightness(0.97) saturate(0.92)';
const FILTRO_CORCHO_LISO = 'blur(2px) contrast(0.5) brightness(0.86) saturate(1.3)';

/**
 * Tablero de corcho con marco de madera y la luz de una lámpara arriba a la izquierda.
 * `lectura`: dónde baja la textura para leer. `'todo'` (por defecto) alisa el tablero entero, que en el expediente es
 * casi todo zona de lectura; una zona alisa solo ese rectángulo, con borde difuminado (el resto queda con su veta);
 * `null` deja la textura original.
 */
export const TableroCorcho: React.FC<{ ancho?: number; alto?: number; textura?: string | null; marco?: number; lectura?: 'todo' | ZonaLectura | null; children?: ReactNode }> = ({
  ancho = 1920, alto = 1080, textura = RUTAS_EXPEDIENTE.corcho, marco = 34, lectura = 'todo', children,
}) => {
  const imagen = (filtro: string) => (
    <Img src={compartido(textura ?? '')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: filtro }} />
  );
  let mascara: CSSProperties | null = null;
  if (lectura && lectura !== 'todo') {
    const { x, y, ancho: w, alto: h, borde = 60 } = lectura;
    const h1 = `linear-gradient(to right, transparent ${x - borde}px, #000 ${x}px, #000 ${x + w}px, transparent ${x + w + borde}px)`;
    const v1 = `linear-gradient(to bottom, transparent ${y - borde}px, #000 ${y}px, #000 ${y + h}px, transparent ${y + h + borde}px)`;
    mascara = { maskImage: `${h1}, ${v1}`, maskComposite: 'intersect', WebkitMaskImage: `${h1}, ${v1}`, WebkitMaskComposite: 'source-in' };
  }
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: ancho, height: alto, background: '#5a3d22' }}>
      {/* marco de madera: dos tonos y una arista de luz */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #7a5530 0%, #5b3b1f 45%, #4a2f18 100%)',
        boxShadow: 'inset 0 0 0 3px #3a2412, inset 3px 3px 0 5px rgba(255,220,170,.18)' }} />
      <div style={{ position: 'absolute', left: marco, top: marco, width: ancho - 2 * marco, height: alto - 2 * marco, overflow: 'hidden',
        boxShadow: 'inset 0 6px 14px rgba(0,0,0,.55), inset 0 0 0 2px rgba(0,0,0,.4)' }}>
        {textura ? (
          <>
            {lectura === 'todo' ? null : imagen(FILTRO_CORCHO)}
            {/* el desenfoque come el borde de la imagen: se agranda un poco para que no entre el fondo por los lados */}
            {lectura ? <div style={{ position: 'absolute', inset: 0, ...mascara }}><div style={{ position: 'absolute', inset: -8 }}>{imagen(FILTRO_CORCHO_LISO)}</div></div> : null}
          </>
        ) : (
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
            <filter id="corcho-ruido" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={18} />
              <feColorMatrix type="matrix" values="0 0 0 0 0.6  0 0 0 0 0.41  0 0 0 0 0.25  0 0 0 -1.4 1.05" />
            </filter>
            <rect width="100%" height="100%" fill="#9a6940" />
            <rect width="100%" height="100%" filter="url(#corcho-ruido)" />
          </svg>
        )}
        {/* luz de lámpara: de arriba a la izquierda; el borde de abajo a la derecha cae en sombra */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 85% at 28% 22%, rgba(255,226,170,.20) 0%, rgba(255,226,170,0) 55%, rgba(20,10,0,.38) 100%)' }} />
      </div>
      <div style={{ position: 'absolute', left: marco, top: marco, width: ancho - 2 * marco, height: alto - 2 * marco }}>{children}</div>
    </div>
  );
};

// --- chinche ------------------------------------------------------------------------------------------------

/**
 * Chinche clavada: la punta de la aguja queda en (x, y). Llega desde arriba (hacia la cámara), así que no se deforma:
 * se pasa apenas de tamaño y vuelve (CLAUDE.md §4, «desde arriba»). La sombra se acorta al clavar.
 */
export const Chinche: React.FC<{ x: number; y: number; color?: ColorChinche; tam?: number; clava?: number; t: number }> = ({ x, y, color = 'roja', tam = 54, clava, t }) => {
  const k = clava === undefined ? 1 : tramo(t, clava - 0.16, 0.16, 'tenso');
  if (k <= 0) return null;
  const pasa = clava === undefined ? 0 : asienta(t, clava, 0.09, 30, 14);
  const s = mix(1.5, 1, k) + pasa;
  // punta de la aguja en el PNG: (18 %, 92 %) del ancho y el alto
  const w = tam, h = tam * 1.19;
  return (
    <div style={{ position: 'absolute', left: x - w * 0.18, top: y - h * 0.92, width: w, height: h, opacity: clamp(k * 2.5),
      transform: `scale(${s})`, transformOrigin: '18% 92%', filter: sombraSilueta(mix(24, ALTURA.chinche, k)) }}>
      <Img src={compartido(RUTAS_EXPEDIENTE.chinche(color))} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
};

// --- hilo ---------------------------------------------------------------------------------------------------

/** La curva de un hilo que se tiende de `de` a `a` desde `en` y se tensa (la comba baja hasta casi nada). */
const curvaHilo = (de: [number, number], a: [number, number], en: number, dura: number, t: number, tension: number): { d: string; k: number } => {
  const k = tramo(t, en, dura, 'natural');
  const kt = tramo(t, en + dura * 0.7, 0.45, 'pesado');
  const ex = mix(de[0], a[0], k), ey = mix(de[1], a[1], k);
  const L = Math.hypot(a[0] - de[0], a[1] - de[1]);
  const comba = mix(0.2, tension, kt) * L + asienta(t, en + dura * 0.7 + 0.45, 6, 12, 6);
  const mx = (de[0] + ex) / 2, my = (de[1] + ey) / 2 + comba * k;
  return { d: `M${de[0]} ${de[1]} Q${mx} ${my} ${ex} ${ey}`, k };
};

/**
 * Hilo que se tiende entre dos chinches: sale flojo de `de`, viaja hasta `a` y se tensa (la comba baja hasta casi nada).
 * Rojo = culpa (une a los implicados, DIRECCION_EXPEDIENTE §8). Tiene sombra propia sobre el corcho.
 */
export const Hilo: React.FC<{ de: [number, number]; a: [number, number]; en: number; dura?: number; color?: string; t: number; tension?: number }> = ({
  de, a, en, dura = 0.9, color = '#a32a20', t, tension = 0.03,
}) => {
  const { d, k } = curvaHilo(de, a, en, dura, t, tension);
  if (k <= 0) return null;
  return (
    <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <path d={d} transform="translate(4 7)" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={4.5} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
      <path d={d} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth={1.2} strokeDasharray="3 5" strokeLinecap="round" />
    </svg>
  );
};

/** Hueso del hilo crudo: más claro que el papel de las fichas (`#f3eee3`… medido en INFORME 18) y sin brillo. */
export const HILO_CRUDO = '#f4eedf';

/**
 * El hilo crudo (Ep. 2, C1; DIRECCION_EXPEDIENTE §14–15): algodón sin teñir, color hueso, mate. Dice una sola cosa: **esto
 * viene del episodio anterior**. Es un enlace aparte, no un tipo de flecha: no lleva rótulo ni dirección, no reemplaza a
 * una flecha y **nunca es rojo** (por eso no recibe color). Se tiende de la pieza vieja a la nueva cuando la voz o la
 * pantalla hace el enlace y se queda.
 *
 * Cómo se distingue del rojo además del color: más grueso y opaco, con la torsión del algodón (rayitas oblicuas en un
 * tono apenas más oscuro, no el brillo blanco del hilo rojo) y fibras sueltas en los dos extremos.
 */
export const HiloCrudo: React.FC<{ de: [number, number]; a: [number, number]; en: number; dura?: number; t: number; tension?: number }> = ({
  de, a, en, dura = 1.1, t, tension = 0.04,
}) => {
  const { d, k } = curvaHilo(de, a, en, dura, t, tension);
  if (k <= 0) return null;
  const kf = tramo(t, en + dura, 0.3, 'ligero');
  const fibras = (o: [number, number], s: number) => (
    <g stroke="#d9cfb8" strokeWidth={1.3} strokeLinecap="round" opacity={kf}>
      <path d={`M${o[0]} ${o[1]} q${8 * s} ${-6} ${15 * s} ${-3}`} fill="none" />
      <path d={`M${o[0]} ${o[1]} q${9 * s} ${4} ${13 * s} ${9}`} fill="none" />
    </g>
  );
  return (
    <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <path d={d} transform="translate(4 7)" fill="none" stroke="rgba(0,0,0,.4)" strokeWidth={6.5} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#c9bda3" strokeWidth={6.5} strokeLinecap="round" />
      <path d={d} fill="none" stroke={HILO_CRUDO} strokeWidth={5} strokeLinecap="round" />
      {/* la torsión del algodón: rayitas cortas y oblicuas, mate */}
      <path d={d} fill="none" stroke="#cfc3a8" strokeWidth={5} strokeDasharray="1.6 5.4" strokeLinecap="butt" opacity={0.85} />
      {fibras(de, a[0] >= de[0] ? -1 : 1)}
      {k >= 1 ? fibras(a, a[0] >= de[0] ? 1 : -1) : null}
    </svg>
  );
};

// --- pieza --------------------------------------------------------------------------------------------------

/**
 * Una pieza del corcho (foto, cartulina, nota, recorte): centro en (x, y), girada `rot` grados. Si tiene `cae`, llega
 * desde la cámara (más grande y con sombra larga) y se apoya en ese segundo; la chinche la clava un instante después
 * (`clava` = cae + 0,12 s). Sin `cae`, ya estaba en el tablero.
 *
 * `caja`: la pieza es un rectángulo sin nada que sobresalga (una foto, una hoja): su sombra va con `box-shadow` y no con
 * el filtro `drop-shadow`. Hace falta en la pieza a la que la cámara ENTRA: un filtro sobre una pieza que llena el cuadro
 * a ×4 es lo más caro del tablero (medido en la muestra 20: el tramo del escenario bajó de 12,3 a 3,1 s de render por segundo de video a 1080p).
 */
export const Pieza: React.FC<{
  x: number; y: number; ancho: number; rot?: number; cae?: number; t: number; chinche?: { color: ColorChinche; dx: number; dy: number; tam?: number } | null;
  children: ReactNode; style?: CSSProperties; caja?: boolean;
}> = ({ x, y, ancho, rot = 0, cae, t, chinche, children, style, caja = false }) => {
  const k = cae === undefined ? 1 : tramo(t, cae - 0.42, 0.42, 'tenso');
  if (k <= 0) return null;
  const s = mix(1.35, 1, k);
  const giro = rot + (1 - k) * 7 + (cae === undefined ? 0 : asienta(t, cae, 1.4, 16, 8));
  // una sola luz (sombras.ts): al caer, la sombra está lejos y blanda; al apoyarse, corta y con contacto
  const altura = mix(60, ALTURA.foto, k);
  const clava = cae === undefined ? undefined : cae + 0.12;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: ancho, transform: `translate(-50%, -50%) rotate(${giro}deg) scale(${s})`, opacity: clamp(k * 3), ...(caja ? { boxShadow: sombraCaja(altura) } : { filter: sombraSilueta(altura) }), ...style }}>
        {children}
      </div>
      {chinche ? <Chinche x={chinche.dx} y={chinche.dy} color={chinche.color} tam={chinche.tam} clava={clava} t={t} /> : null}
    </div>
  );
};

// --- cartulina ----------------------------------------------------------------------------------------------

/** Ficha de cartulina rayada con el nombre (imprenta, grande) y el cargo y los años (máquina, debajo). */
export const Cartulina: React.FC<{ nombre: string; cargo?: string; ancho: number; variante?: 'a' | 'b' }> = ({ nombre, cargo, ancho, variante = 'a' }) => {
  const [W, H] = variante === 'a' ? [990, 643] : [806, 610];
  const alto = (ancho * H) / W;
  const u = ancho / 400; // unidad: la cartulina de 400 px de ancho lleva el nombre a 34 px
  return (
    <div style={{ position: 'relative', width: ancho, height: alto }}>
      <Img src={compartido(variante === 'a' ? RUTAS_EXPEDIENTE.cartulina : RUTAS_EXPEDIENTE.cartulinaB)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', left: 22 * u, right: 18 * u, top: 30 * u, color: TINTA }}>
        <div style={{ fontFamily: fuente.imprenta, fontSize: 34 * u, lineHeight: 1.0, letterSpacing: '0.02em' }}>{nombre}</div>
        {cargo ? <div style={{ fontFamily: fuente.maquina, fontSize: 24 * u, lineHeight: 1.2, marginTop: 9 * u }}>{cargo}</div> : null}
      </div>
    </div>
  );
};

/** Nota amarilla con una línea a mano (para lo que se anota encima, no para datos largos). */
export const Nota: React.FC<{ texto: string; ancho: number }> = ({ texto, ancho }) => {
  const u = ancho / 260;
  return (
    <div style={{ position: 'relative', width: ancho, height: (ancho * 647) / 666 }}>
      <Img src={compartido(RUTAS_EXPEDIENTE.nota)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', left: 20 * u, right: 26 * u, top: 34 * u, fontFamily: fuente.maquina, fontSize: 30 * u, lineHeight: 1.15, color: TINTA }}>{texto}</div>
    </div>
  );
};
