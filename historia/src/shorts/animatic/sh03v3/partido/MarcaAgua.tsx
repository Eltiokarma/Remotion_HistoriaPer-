import { AbsoluteFill, Img } from 'remotion';
import { compartido } from '../../../../estilo/recursos';

/**
 * MARCA DE AGUA DEL CANAL «Ni Medio Peso» (Karma, 2026-12-17: «una marca de agua tanto arriba como abajo para las personas que nos
 * intenten robar el contenido»). El logo v2 aprobado por Gerson (`marca/logo/`, reducido a 720 px de ancho).
 *
 * - Dos copias en diagonal (arriba a la derecha, abajo a la izquierda): recortar un borde no las quita las dos, y ninguna cae sobre
 *   los rótulos (arriba empiezan en y = 216) ni sobre las placas de las citas (abajo, de x = 376 a 1048).
 * - Quietas todo el video, a 0,75 de opacidad: se leen, pero no compiten con la imagen. El texto marrón del logo no se lee sobre
 *   tinta (aviso del README del logo; a los 6 s la de abajo cae sobre el corregidor): llevan un halo de papel que las despega.
 * - Coordenadas del lienzo de 1080 × 1920 (en porcentaje, para cualquier escala de render).
 */
const ANCHO = 250; // px del lienzo de 1080
const ALTO = Math.round((ANCHO * 880) / 2130);
const MARGEN = 40;
const pc = (v: number, total: number) => `${((v / total) * 100).toFixed(3)}%`;

const Logo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Img src={compartido('marca/ni-medio-peso-720.png')}
    style={{ position: 'absolute', left: pc(x, 1080), top: pc(y, 1920), width: pc(ANCHO, 1080), height: pc(ALTO, 1920), opacity: 0.75,
      filter: 'drop-shadow(0 0 2px rgba(241,233,218,0.95)) drop-shadow(0 0 5px rgba(241,233,218,0.7))' }} />
);

export const MarcaAgua: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <Logo x={1080 - MARGEN - ANCHO} y={MARGEN} />
    <Logo x={MARGEN} y={1920 - MARGEN - ALTO} />
  </AbsoluteFill>
);
