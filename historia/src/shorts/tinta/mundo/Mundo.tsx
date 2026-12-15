import { createContext, useContext } from 'react';
import { CENTRO, type Encuadre } from './camara';

/**
 * El mundo de tinta bajo la cámara virtual: una capa recortada a la banda (y 500–1260 por defecto) con un grupo que lleva las
 * coordenadas del mundo a la pantalla. Dentro, cada pieza se dibuja en coordenadas del mundo (SVG o `<Img>` con posición
 * absoluta). El contexto da la escala para que los trazos no adelgacen con el zoom: `useTrazo()(6)` son 6 px en pantalla a
 * cualquier escala (guion §3.2, «non-scaling-stroke»; aquí calculado, porque el zoom va por CSS y no por el SVG).
 */
const Ctx = createContext<Encuadre>({ cx: 540, cy: 880, s: 1 });
export const useCamara = () => useContext(Ctx);
export const useTrazo = () => {
  const c = useContext(Ctx);
  return (px: number) => px / c.s;
};

export const Mundo: React.FC<{ cam: Encuadre; ancho: number; alto: number; banda?: [number, number]; children: React.ReactNode }> = ({ cam, ancho, alto, banda = [500, 1260], children }) => (
  <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${banda[0]}px 0 ${1920 - banda[1]}px 0)` }}>
    <div style={{
      position: 'absolute', left: 0, top: 0, width: ancho, height: alto, transformOrigin: '0 0',
      transform: `translate(${CENTRO.x}px, ${CENTRO.y}px) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(3)}px, ${(-cam.cy).toFixed(3)}px)`,
    }}>
      <Ctx.Provider value={cam}>{children}</Ctx.Provider>
    </div>
  </div>
);

/** Un lienzo SVG del tamaño del mundo, en sus coordenadas, que no recorta lo que sale del borde. */
export const Lienzo: React.FC<{ ancho: number; alto: number; children: React.ReactNode; opacidad?: number }> = ({ ancho, alto, children, opacidad = 1 }) => (
  <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: opacidad }}>
    {children}
  </svg>
);
