import { Img } from 'remotion';
import { compartido } from '../../estilo/recursos';
import type { Vista } from './Camara3D';

/**
 * Corcho sin fin (DIRECCION_EXPEDIENTE §17.2): el tablero ya no es una imagen de 1920 × 1080 con marco, sino una loseta
 * de 1024 px **sin costura** que se repite donde mire la cámara. El mundo tiene el ancho que pida la línea de tiempo y
 * cuesta lo mismo, porque solo se montan las losetas que tocan la vista (de 6 a 12 a escala 1).
 *
 * La loseta sale por programación del corcho de Higgsfield de la muestra 18 (`laboratorio/muestras/20-linea-de-tiempo/
 * recortar.py`): se aplana su luz, se corre media loseta y se funde la cruz central. `liso` es la misma, ya «alisada»
 * para leer (§13): menos contraste, un poco más oscura; horneada en el archivo, sin filtros CSS por loseta.
 *
 * Para que la repetición no se note como cuadrícula, cada columna puede ir espejada en horizontal y cada fila en vertical
 * (elegido por una función fija del índice: mismo dibujo en cada render). Espejar por columnas y por filas enteras
 * conserva la continuidad en todas las costuras.
 *
 * Va dentro de `Mundo3D`, como primer hijo (z = 0).
 */
export const RUTAS_MOSAICO = {
  veta: 'imagenes/expediente/corcho/corcho-mosaico.jpg',
  liso: 'imagenes/expediente/corcho/corcho-mosaico-liso.jpg',
} as const;

const LOSETA = 1024;
/** Espejado fijo por índice (sin azar en render): patrón aperiódico corto. */
const espejo = (i: number): boolean => ((i * 7 + (i >> 1) * 3 + (i < 0 ? 1 : 0)) & 3) === 1 || ((i * 5) & 7) === 3;

export const CorchoSinFin: React.FC<{ vista: Vista; variante?: keyof typeof RUTAS_MOSAICO; loseta?: number }> = ({ vista, variante = 'liso', loseta = LOSETA }) => {
  const i0 = Math.floor(vista.x0 / loseta), i1 = Math.floor(vista.x1 / loseta);
  const j0 = Math.floor(vista.y0 / loseta), j1 = Math.floor(vista.y1 / loseta);
  const src = compartido(RUTAS_MOSAICO[variante]);
  const losetas: React.ReactNode[] = [];
  for (let j = j0; j <= j1; j++) {
    for (let i = i0; i <= i1; i++) {
      // 1 px de solape: al escalar, el redondeo no abre una línea entre losetas
      losetas.push(
        <Img key={`${i}_${j}`} src={src} style={{ position: 'absolute', left: i * loseta - 0.5, top: j * loseta - 0.5, width: loseta + 1, height: loseta + 1,
          transform: `scale(${espejo(i) ? -1 : 1}, ${espejo(j + 11) ? -1 : 1})` }} />,
      );
    }
  }
  return <>{losetas}</>;
};

/** Cuántas losetas monta una vista (para el informe de costo). */
export const losetasDe = (vista: Vista, loseta = LOSETA): number =>
  (Math.floor(vista.x1 / loseta) - Math.floor(vista.x0 / loseta) + 1) * (Math.floor(vista.y1 / loseta) - Math.floor(vista.y0 / loseta) + 1);
