import { AbsoluteFill, Img } from 'remotion';
import { mix, tramo } from '../../direction/anim';
import { compartido } from '../../estilo/recursos';
import { sombraSilueta } from './sombras';

/**
 * El gato de los respiros (DIRECCION_EXPEDIENTE §4): azul ultramar con trazos blancos de grabado, ojos ocre, de pie
 * como persona. Su aspecto no cambia nunca: sale siempre de la hoja de personaje de Higgsfield
 * (`public/compartido/imagenes/expediente/mascotas/gato/`, RECURSOS.md de la muestra 18), pose a pose.
 *
 * Reglas: solo en respiros y transiciones, nunca encima de una víctima ni de un dato de sufrimiento; uno o dos por
 * episodio.
 */

export type PoseGato =
  | 'frente' | 'perfil' | 'tranquilo' | 'robando' | 'sorprendido'
  // cuadros clave de la segunda hoja (muestra 19, `mascotas/gato-hoja-2.png`)
  | 'orejas-abajo' | 'reojo' | 'pescado-escondido' | 'tira-hilo';

/**
 * Tamaño de cada pose recortada (px); los pies tocan el borde de abajo. El tercer número es la escala de la hoja: las
 * poses de la primera hoja se muestran todas a `alto`; las de la segunda, a su altura real respecto de un gato de pie de
 * 1180 px (con las orejas caídas o agachado es más bajo, no más chico).
 */
export const POSES_GATO: Record<PoseGato, [number, number, number?]> = {
  frente: [486, 1178],
  perfil: [441, 1189],
  tranquilo: [512, 1181],
  robando: [603, 1152],
  sorprendido: [581, 1191],
  'orejas-abajo': [544, 1081, 1081 / 1180],
  reojo: [510, 1206, 1206 / 1180],
  'pescado-escondido': [549, 1206, 1206 / 1180],
  'tira-hilo': [703, 1087, 1087 / 1180],
};

/** Dónde sale el hilo de la boca en la pose «tira-hilo», en px de la pieza (medido en recortar_mascotas.py). */
export const BOCA_TIRA_HILO: [number, number] = [693, 315];

/** Punto de la boca (fin del hilo) para un gato en (x, y) de alto `alto` con la pose «tira-hilo». */
export const bocaDelGato = (x: number, y: number, alto: number, voltea = false): [number, number] => {
  const [w, h, r = 1] = POSES_GATO['tira-hilo'];
  const e = (alto * r) / h;
  const dx = (BOCA_TIRA_HILO[0] - w / 2) * e;
  return [x + (voltea ? -dx : dx), y - (h - BOCA_TIRA_HILO[1]) * e];
};

export const rutaGato = (p: PoseGato) => `imagenes/expediente/mascotas/gato/gato-${p}.png`;
export const RUTA_SORPRESA = 'imagenes/expediente/mascotas/gato-sorpresa.png';

/**
 * Fondos de la sorpresa (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §14): el rojo de siempre o un fondo plano de la paleta.
 * Los PNG de la paleta salen de `gato-sorpresa.png` cambiando solo el fondo (muestra 19, `recortar_mascotas.py`).
 */
export const FONDOS_SORPRESA = { rojo: '#e30d0d', negro: '#1c1b19', verde: '#5e6b4e', ocre: '#c2a878' } as const;
export type FondoSorpresa = keyof typeof FONDOS_SORPRESA;
export const rutaSorpresa = (f: FondoSorpresa) => (f === 'rojo' ? RUTA_SORPRESA : `imagenes/expediente/mascotas/gato-sorpresa-${f}.png`);

/**
 * El gato parado en (x, y): x es el centro de los pies, y el suelo. `paso` (0–1 por paso) lo hace caminar: sube y baja
 * en arco y se mece; con `voltea` mira a la izquierda. Todas las poses se cargan siempre (ocultas) para que el cambio
 * de pose no espere una imagen.
 */
export const Gato: React.FC<{ pose: PoseGato; x: number; y: number; alto: number; paso?: number; altoPaso?: number; voltea?: boolean; opacidad?: number;
  /** Giro extra (grados) alrededor de los pies: inclinarse, tirar, encogerse. */ giro?: number;
  /** Aplastar y estirar alrededor de los pies (área constante): 1 = nada; 0,96 = se encoge (suspiro). */ aplasta?: number;
  filtro?: string;
  /** Sobre el corcho (no parado en una mesa): altura para la sombra arrojada de `sombras.ts`, la misma luz que las piezas. Sin ella, solo la sombra de contacto de los pies. */
  altura?: number;
}> = ({
  pose, x, y, alto, paso, altoPaso = 14, voltea = false, opacidad = 1, giro = 0, aplasta = 1, filtro, altura,
}) => {
  const filtros = [altura === undefined ? null : sombraSilueta(altura), filtro].filter(Boolean).join(' ') || undefined;
  const fase = paso === undefined ? 0 : paso * Math.PI;
  const sube = paso === undefined ? 0 : Math.abs(Math.sin(fase)) * altoPaso;
  const mece = paso === undefined ? 0 : Math.sin(fase) * 2.2;
  return (
    <>
      {(Object.keys(POSES_GATO) as PoseGato[]).map((p) => {
        const [w, h, r = 1] = POSES_GATO[p];
        const altoP = alto * r;
        const ancho = (altoP * w) / h;
        return (
          <div key={p} style={{ position: 'absolute', left: x - ancho / 2, top: y - altoP - sube, width: ancho, height: altoP, opacity: p === pose ? opacidad : 0,
            transform: `scaleX(${voltea ? -1 : 1}) rotate(${mece + giro}deg) scale(${1 / aplasta}, ${aplasta})`, transformOrigin: '50% 100%', filter: filtros }}>
            <Img src={compartido(rutaGato(p))} style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>
        );
      })}
      {/* sombra de contacto: se achica cuando el pie se levanta */}
      <div style={{ position: 'absolute', left: x - alto * 0.18, top: y - alto * 0.02, width: alto * 0.36, height: alto * 0.05, borderRadius: '50%', opacity: opacidad * (0.55 - sube / (altoPaso * 4)),
        background: 'radial-gradient(ellipse at center, rgba(0,0,0,.6) 0%, rgba(0,0,0,.25) 50%, transparent 72%)' }} />
    </>
  );
};

/** El pescado que se roba: ocre con escamas en línea ultramar, como el que lleva en la pose «robando». */
export const Pescado: React.FC<{ x: number; y: number; ancho: number; rot?: number }> = ({ x, y, ancho, rot = 0 }) => (
  <svg viewBox="0 0 200 90" width={ancho} height={(ancho * 90) / 200} style={{ position: 'absolute', left: x - ancho / 2, top: y - (ancho * 90) / 400, overflow: 'visible', transform: `rotate(${rot}deg)` }}>
    <g stroke="#1b2a8a" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M150 45 L194 14 L184 45 L194 76 Z" fill="#e9a81e" />
      <path d="M8 45 C30 8 110 2 152 45 C110 88 30 82 8 45 Z" fill="#f0b323" />
      <path d="M44 22 C54 40 54 50 44 68" fill="none" />
      {[72, 92, 112].map((cx) => <path key={cx} d={`M${cx} 30 q10 7 0 14 M${cx} 50 q10 7 0 14`} fill="none" strokeWidth={3.5} />)}
      <circle cx={30} cy={38} r={6} fill="#fbf3d9" />
      <circle cx={31} cy={38} r={2.6} fill="#1b2a8a" stroke="none" />
    </g>
  </svg>
);

/**
 * La sorpresa del gato: un corte de 1–2 s a fondo rojo (o de la paleta, `fondo`), con los ojos enormes. Entra en seco (es un corte, no un fundido)
 * y la imagen se pasa apenas de tamaño y vuelve, como un golpe de cámara; sale en seco. El rojo vivo es solo de este
 * gesto (§4): es la excepción reservada.
 */
export const SorpresaGato: React.FC<{ t: number; en: number; dura: number; fondo?: FondoSorpresa }> = ({ t, en, dura, fondo = 'rojo' }) => {
  if (t < en || t >= en + dura) return null;
  const k = tramo(t, en, 0.14, 'tenso');
  const s = mix(1.12, 1, k);
  // el temblor del susto: dos cuadros de sacudida y quieto, sin azar (seno de alta frecuencia que se apaga)
  const sac = 7 * Math.exp(-(t - en) * 16) * Math.sin((t - en) * 90);
  return (
    <AbsoluteFill style={{ background: FONDOS_SORPRESA[fondo], overflow: 'hidden' }}>
      <Img src={compartido(rutaSorpresa(fondo))} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover',
        transform: `translate(${sac}px, ${-sac * 0.5}px) scale(${s})` }} />
    </AbsoluteFill>
  );
};
