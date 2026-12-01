import { AbsoluteFill, Img } from 'remotion';
import { mix, tramo } from '../../direction/anim';
import { compartido } from '../../estilo/recursos';

/**
 * El gato de los respiros (DIRECCION_EXPEDIENTE §4): azul ultramar con trazos blancos de grabado, ojos ocre, de pie
 * como persona. Su aspecto no cambia nunca: sale siempre de la hoja de personaje de Higgsfield
 * (`public/compartido/imagenes/expediente/mascotas/gato/`, RECURSOS.md de la muestra 18), pose a pose.
 *
 * Reglas: solo en respiros y transiciones, nunca encima de una víctima ni de un dato de sufrimiento; uno o dos por
 * episodio.
 */

export type PoseGato = 'frente' | 'perfil' | 'tranquilo' | 'robando' | 'sorprendido';

/** Tamaño de cada pose en la hoja recortada (px); los pies tocan el borde de abajo. */
export const POSES_GATO: Record<PoseGato, [number, number]> = {
  frente: [486, 1178],
  perfil: [441, 1189],
  tranquilo: [512, 1181],
  robando: [603, 1152],
  sorprendido: [581, 1191],
};

export const rutaGato = (p: PoseGato) => `imagenes/expediente/mascotas/gato/gato-${p}.png`;
export const RUTA_SORPRESA = 'imagenes/expediente/mascotas/gato-sorpresa.png';

/**
 * El gato parado en (x, y): x es el centro de los pies, y el suelo. `paso` (0–1 por paso) lo hace caminar: sube y baja
 * en arco y se mece; con `voltea` mira a la izquierda. Todas las poses se cargan siempre (ocultas) para que el cambio
 * de pose no espere una imagen.
 */
export const Gato: React.FC<{ pose: PoseGato; x: number; y: number; alto: number; paso?: number; altoPaso?: number; voltea?: boolean; opacidad?: number }> = ({
  pose, x, y, alto, paso, altoPaso = 14, voltea = false, opacidad = 1,
}) => {
  const fase = paso === undefined ? 0 : paso * Math.PI;
  const sube = paso === undefined ? 0 : Math.abs(Math.sin(fase)) * altoPaso;
  const mece = paso === undefined ? 0 : Math.sin(fase) * 2.2;
  return (
    <>
      {(Object.keys(POSES_GATO) as PoseGato[]).map((p) => {
        const [w, h] = POSES_GATO[p];
        const ancho = (alto * w) / h;
        return (
          <div key={p} style={{ position: 'absolute', left: x - ancho / 2, top: y - alto - sube, width: ancho, height: alto, opacity: p === pose ? opacidad : 0,
            transform: `scaleX(${voltea ? -1 : 1}) rotate(${mece}deg)`, transformOrigin: '50% 100%' }}>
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
 * La sorpresa del gato: un corte de 1–2 s a fondo rojo, con los ojos enormes. Entra en seco (es un corte, no un fundido)
 * y la imagen se pasa apenas de tamaño y vuelve, como un golpe de cámara; sale en seco. El rojo vivo es solo de este
 * gesto (§4): es la excepción reservada.
 */
export const SorpresaGato: React.FC<{ t: number; en: number; dura: number }> = ({ t, en, dura }) => {
  if (t < en || t >= en + dura) return null;
  const k = tramo(t, en, 0.14, 'tenso');
  const s = mix(1.12, 1, k);
  // el temblor del susto: dos cuadros de sacudida y quieto, sin azar (seno de alta frecuencia que se apaga)
  const sac = 7 * Math.exp(-(t - en) * 16) * Math.sin((t - en) * 90);
  return (
    <AbsoluteFill style={{ background: '#e30d0d', overflow: 'hidden' }}>
      <Img src={compartido(RUTA_SORPRESA)} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover',
        transform: `translate(${sac}px, ${-sac * 0.5}px) scale(${s})` }} />
    </AbsoluteFill>
  );
};
