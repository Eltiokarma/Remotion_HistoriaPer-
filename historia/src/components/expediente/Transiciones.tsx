import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { mix, tramo } from '../../direction/anim';
import type { Toma3D } from './Camara3D';

/**
 * Transiciones del expediente (DIRECCION_EXPEDIENTE §17.5). Prohibido el deslizar-y-fundir de diapositiva: cada una
 * conserva o revela una relación (si no, vale más un corte). Catálogo y dónde vive cada una:
 *
 *  1. **Zoom a una foto que cobra vida**: `tomaAVentana()` (la cámara llena el cuadro con la ventana de la foto) +
 *     `Escenario` (la foto es un escenario de capas con paralaje). Se vuelve con la toma inversa.
 *  2. **Viaje por el riel**: una `Toma3D` larga con `anticipa`, más `vaYVuelve()` para inclinar el tablero hacia donde va
 *     (`Camara3D.tsx`); el corredor de `RielMundo` sigue a la cámara y cuenta los años.
 *  3. **Un objeto que cruza y tapa**: `CruzaYTapa` (abajo). Lo que hay debajo cambia cuando el objeto cubre todo el cuadro.
 *  4. **Cambio de foco entre capas**: una pieza sube en Z (`<Capa z>`) y el tablero, que es una capa plana, se desenfoca y
 *     se oscurece (`filtro` de `<Capa>`). Es la más cara: ver el costo en el informe de la muestra 20.
 *  5. **Corte por coincidencia de forma**: no necesita pieza; es un corte entre dos planos con la misma silueta en el mismo
 *     lugar del cuadro (pendiente de muestra).
 *
 * Cada episodio alterna; ninguna se repite tres veces seguidas.
 */

/** La toma que llena el cuadro con una ventana del mundo (centro y ancho en px del mundo). `holgura` > 1 deja ver su marco. */
export const tomaAVentana = (v: { x: number; y: number; ancho: number }, en: number, dura: number, extra: Partial<Toma3D> = {}, holgura = 1): Toma3D => ({
  en, dura, x: v.x, y: v.y, escala: 1920 / (v.ancho * holgura), peso: 'pesado', ...extra,
});

/** Segundo en que el objeto que cruza cubre todo el cuadro: ahí se cambia lo de abajo. */
export const mitadDeCruce = (en: number, dura: number): number => en + dura / 2;

/**
 * Un objeto que cruza y tapa (una carpeta, un fardo, el ala del cuervo): entra por un lado, cubre el cuadro entero a la
 * mitad del cruce y sale por el otro. Va en coordenadas de pantalla, encima de todo. El objeto (`children`) se dibuja en
 * una caja de `ancho` × `alto` px, que debe ser más grande que el cuadro (por defecto 2500 × 1500) para taparlo.
 * Lleva su propia sombra adelantada: se ve que pasa cerca de la cámara.
 */
export const CruzaYTapa: React.FC<{ t: number; en: number; dura: number; ancho?: number; alto?: number; giro?: number; desde?: 'izq' | 'der'; children: ReactNode }> = ({
  t, en, dura, ancho = 2500, alto = 1500, giro = -4, desde = 'izq', children,
}) => {
  if (t < en || t > en + dura) return null;
  // acelera hasta tapar y frena al salir: lo más rápido es cuando cubre (nadie llega a leer la carpeta)
  const k = tramo(t, en, dura, 'solemne');
  const s = desde === 'izq' ? 1 : -1;
  const recorrido = 1920 / 2 + ancho / 2 + 200;
  const x = 960 + s * mix(-recorrido, recorrido, k);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: x - ancho / 2 + s * 70, top: 540 - alto / 2 + 60, width: ancho, height: alto, transform: `rotate(${giro}deg)`, background: 'rgba(0,0,0,.42)', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', left: x - ancho / 2, top: 540 - alto / 2, width: ancho, height: alto, transform: `rotate(${giro + (k - 0.5) * 3}deg)` }}>{children}</div>
    </AbsoluteFill>
  );
};

/** La carpeta de manila del acta, vista de cerca, para cruzar el cuadro: tapa lisa con su pestaña y su broche. */
export const CarpetaQueCruza: React.FC<{ ancho?: number; alto?: number; rotulo?: string }> = ({ ancho = 2500, alto = 1500 }) => (
  <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{ display: 'block', overflow: 'visible' }}>
    <path d={`M0 90 L${ancho * 0.56} 90 L${ancho * 0.6} 0 L${ancho * 0.84} 0 L${ancho * 0.88} 90 L${ancho} 90 L${ancho} ${alto} L0 ${alto} Z`} fill="#c4a066" />
    <path d={`M0 90 L${ancho * 0.56} 90 L${ancho * 0.6} 0 L${ancho * 0.84} 0 L${ancho * 0.88} 90 L${ancho} 90`} fill="none" stroke="#8a6a3a" strokeWidth={6} />
    <rect x={0} y={90} width={ancho} height={alto - 90} fill="url(#carpeta-luz)" />
    <defs>
      <linearGradient id="carpeta-luz" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="rgba(255,240,200,.28)" />
        <stop offset="0.5" stopColor="rgba(255,240,200,0)" />
        <stop offset="1" stopColor="rgba(60,35,10,.3)" />
      </linearGradient>
    </defs>
    <line x1={ancho * 0.5} y1={90} x2={ancho * 0.5} y2={alto} stroke="#a98652" strokeWidth={5} opacity={0.7} />
  </svg>
);
