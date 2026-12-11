import { azar, semillaDe } from '../../direction/azar';
import { TINTA } from './paleta';

/**
 * Trazos del corrector sobre un rótulo: el tachón y el subrayado (`direccion_v2.md` §2, «Tachón»). Se ponen como hijos de un
 * `Rotulo` y toman el ancho del texto. Rojo #b3261e sobre papel (#e0574b sobre negro). Hechos a mano: una línea apenas
 * torcida, con el azar de su semilla, que se traza de izquierda a derecha con `k` (en `corto`, o `micro` para el repaso).
 */
const linea = (semilla: string, y: number, inclina: number, temblor: number): string => {
  const a = azar(semillaDe(semilla));
  const pts = [0, 0.33, 0.66, 1].map((u) => ({ x: -3 + u * 106, y: y + (u - 0.5) * inclina + a.rango(-temblor, temblor) }));
  return `M${pts[0].x} ${pts[0].y} C ${pts[1].x} ${pts[1].y}, ${pts[2].x} ${pts[2].y}, ${pts[3].x} ${pts[3].y}`;
};

type PropsTrazo = { k: number; semilla: string; color?: string; grosor?: number };

const Trazo: React.FC<PropsTrazo & { d: string; top: string; alto: number }> = ({ k, d, color = TINTA.rojo, grosor = 6, top, alto }) => {
  if (k <= 0.001) return null;
  return (
    <svg viewBox={`0 0 100 ${alto}`} preserveAspectRatio="none" style={{ position: 'absolute', left: 0, width: '100%', top, height: alto, overflow: 'visible', pointerEvents: 'none' }}>
      <path d={d} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" vectorEffect="non-scaling-stroke"
        pathLength={1} strokeDasharray={k >= 1 ? undefined : '1 1'} strokeDashoffset={k >= 1 ? undefined : 1 - k} />
    </svg>
  );
};

/** Tachón: cruza el texto a media altura, un poco subido hacia la derecha. `repaso` (0–1) traza un segundo golpe. */
export const Tachon: React.FC<PropsTrazo & { repaso?: number }> = ({ k, repaso = 0, semilla, color, grosor }) => (
  <>
    <Trazo k={k} semilla={semilla} color={color} grosor={grosor} d={linea(semilla, 20, -6, 2)} top="calc(55% - 20px)" alto={40} />
    <Trazo k={repaso} semilla={`${semilla}-2`} color={color} grosor={grosor} d={linea(`${semilla}-2`, 20, 5, 2.5)} top="calc(48% - 20px)" alto={40} />
  </>
);

/** Subrayado: bajo la línea base, en `micro`. */
export const Subrayado: React.FC<PropsTrazo> = ({ k, semilla, color, grosor = 5 }) => (
  <Trazo k={k} semilla={semilla} color={color} grosor={grosor} d={linea(semilla, 10, 1.5, 1.2)} top="calc(100% - 2px)" alto={20} />
);
