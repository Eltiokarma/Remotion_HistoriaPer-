import { Img, staticFile } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { Pegado } from './Recorte';
import { sombraSilueta } from './sombras';

/**
 * Utilería de ladrón y expresiones (DIRECCION_EXPEDIENTE §17.7).
 *
 * **Utilería**: recortes estilo Vox (semitono, borde de tijera) que se pegan sobre un retrato, además de la cadena y los
 * lentes de `Exageracion`. Regla de época de §11: son símbolos de hoy, se notan como recorte pegado y van **solo** sobre
 * quien el libro da por responsable (con su página en `fuentes.md`); el puro, solo cuando dos partes negocian. Eso lo
 * decide el guion, no la pieza.
 *
 * **Expresión**: el mismo rostro con otra cara (furioso, mañoso, cerrando un trato), generada en Higgsfield desde el
 * retrato de dominio público. Cada expresión se apoya en un hecho del libro y lleva la marca RECREACIÓN (`MarcaRecreacion`).
 * `FueraDeMarco` hace que el busto salga de su foto hacia la cámara.
 *
 * Recursos: `public/compartido/imagenes/expediente/utileria/` y `expresiones/` (laboratorio/muestras/20-linea-de-tiempo/RECURSOS.md).
 */
export const UTILERIA = {
  'reloj-oro': { src: 'compartido/imagenes/expediente/utileria/reloj-oro.png', px: [649, 1134] },
  gorra: { src: 'compartido/imagenes/expediente/utileria/gorra.png', px: [947, 839] },
  'fajo-billetes': { src: 'compartido/imagenes/expediente/utileria/fajo-billetes.png', px: [628, 956] },
  puro: { src: 'compartido/imagenes/expediente/utileria/puro.png', px: [362, 1399] },
} as const;
export type PiezaUtileria = keyof typeof UTILERIA;

export type Puesta = {
  cual: PiezaUtileria;
  /** Centro y ancho, en fracciones del ancho del retrato (como `Pegado`). */
  x: number; y: number; ancho: number; rot?: number;
  /** Segundo en que se pega; por defecto, escalonadas cada 0,3 s desde `en`. */
  en?: number;
};

/**
 * Dónde cae cada pieza sobre un busto de frente (fracciones del ancho del retrato; el alto de un retrato 4:5 es 1,25).
 * Son puntos de partida: cada retrato tiene su cara y se ajusta en los datos del episodio.
 */
export const PUESTA_BUSTO: Record<PiezaUtileria, Omit<Puesta, 'cual' | 'en'>> = {
  gorra: { x: 0.5, y: 0.1, ancho: 0.62, rot: -7 },
  'reloj-oro': { x: 0.16, y: 1.02, ancho: 0.24, rot: -14 },
  'fajo-billetes': { x: 0.86, y: 0.98, ancho: 0.3, rot: 11 },
  puro: { x: 0.68, y: 0.62, ancho: 0.1, rot: 62 },
};

/** Utilería pegada sobre un retrato de ancho `padre` px. Va como hija (o `encima`) de la foto: viaja con ella. */
export const Utileria: React.FC<{ t: number; en: number; padre: number; piezas: (Puesta | PiezaUtileria)[]; paso?: number }> = ({ t, en, padre, piezas, paso = 0.3 }) => (
  <>
    {piezas.map((p, i) => {
      const q: Puesta = typeof p === 'string' ? { cual: p, ...PUESTA_BUSTO[p] } : p;
      return <Pegado key={`${q.cual}${i}`} src={UTILERIA[q.cual].src} t={t} en={q.en ?? en + i * paso} padre={padre} x={q.x} y={q.y} ancho={q.ancho} rot={q.rot ?? 0} />;
    })}
  </>
);

/**
 * Un elemento que sale del marco de su foto hacia el espectador (§17.5). Es un recorte con alfa (el busto con otra
 * expresión) que se dibuja ENCIMA de la foto, más grande que su ventana y sin recortar por arriba ni por los lados; por
 * abajo se corta en `corte` (el borde inferior de la ventana), así parece que sale de adentro.
 *
 * Se pone como hermano de la foto, dentro de una `<Capa z>` más cercana a la cámara que la foto: con la perspectiva de
 * `Mundo3D` crece y se separa de verdad (paralaje). `k` (0–1) es cuánto salió: la escala va de `desde` a 1 y la sombra
 * (altura de `sombras.ts`) se separa y se ablanda.
 *
 * (x, y): dónde queda el punto de corte, centro del borde inferior, en coordenadas del padre. `ancho`: del recorte ya afuera.
 */
export const FueraDeMarco: React.FC<{ src: string; px: readonly [number, number]; x: number; y: number; ancho: number; k: number; t: number; en: number;
  /** Fracción del alto del recorte que queda por debajo del corte (se oculta). */ oculto?: number; desde?: number; altura?: number; giro?: number }> = ({
  src, px, x, y, ancho, k, t, en, oculto = 0.12, desde = 0.72, altura = 60, giro = 0,
}) => {
  if (k <= 0) return null;
  const alto = (ancho * px[1]) / px[0];
  // sale con decisión y se pasa un poco (el cuerpo que se echa hacia adelante), sin deformarse
  const s = mix(desde, 1, k) + asienta(t, en + 0.22, 0.035, 20, 7);
  const cabeceo = giro + asienta(t, en + 0.22, 2.2, 16, 6);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: 'absolute', left: -ancho / 2, top: -alto * (1 - oculto), width: ancho, height: alto, transform: `scale(${s}) rotate(${cabeceo}deg)`, transformOrigin: `50% ${(1 - oculto) * 100}%`,
        opacity: clamp(k * 4), filter: sombraSilueta(altura * k) }}>
        <div style={{ width: '100%', height: '100%', clipPath: `inset(-20% -20% ${oculto * 100}% -20%)` }}>
          <Img src={staticFile(src)} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
      </div>
    </div>
  );
};

/** Avance de una salida de marco: 0 antes de `en`, 1 a los `dura` segundos (arranca fuerte: `ligero`). */
export const salida = (t: number, en: number, dura = 0.28): number => tramo(t, en, dura, 'ligero');
