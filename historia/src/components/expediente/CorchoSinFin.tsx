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
 * Para que la repetición no se note como cuadrícula, las filas van corridas como ladrillos (cada fila, 389 px más que la
 * anterior: la loseta es periódica, así que correr una fila entera no abre ninguna costura). Espejar losetas se probó y
 * se descartó: dibuja «mariposas» simétricas que el ojo encuentra enseguida.
 *
 * Va dentro de `Mundo3D`, como primer hijo (z = 0).
 */
export const RUTAS_MOSAICO = {
  veta: 'imagenes/expediente/corcho/corcho-mosaico.jpg',
  liso: 'imagenes/expediente/corcho/corcho-mosaico-liso.jpg',
} as const;

const LOSETA = 1024;
/** Cuánto se corre cada fila respecto de la anterior (px): un número sin divisor común con la loseta. */
const CORRE = 389;
const mod = (a: number, n: number) => ((a % n) + n) % n;

export const CorchoSinFin: React.FC<{ vista: Vista; variante?: keyof typeof RUTAS_MOSAICO; loseta?: number }> = ({ vista, variante = 'liso', loseta = LOSETA }) => {
  const j0 = Math.floor(vista.y0 / loseta), j1 = Math.floor(vista.y1 / loseta);
  const src = compartido(RUTAS_MOSAICO[variante]);
  const losetas: React.ReactNode[] = [];
  for (let j = j0; j <= j1; j++) {
    const corre = mod(j * CORRE, loseta);
    const i0 = Math.floor((vista.x0 - corre) / loseta), i1 = Math.floor((vista.x1 - corre) / loseta);
    for (let i = i0; i <= i1; i++) {
      // 1 px de solape: al escalar, el redondeo no abre una línea entre losetas
      losetas.push(
        <Img key={`${i}_${j}`} src={src} style={{ position: 'absolute', left: i * loseta + corre - 0.5, top: j * loseta - 0.5, width: loseta + 1, height: loseta + 1 }} />,
      );
    }
  }
  return <>{losetas}</>;
};

/** Cuántas losetas monta una vista (para el informe de costo). */
export const losetasDe = (vista: Vista, loseta = LOSETA): number =>
  (Math.floor(vista.x1 / loseta) - Math.floor(vista.x0 / loseta) + 2) * (Math.floor(vista.y1 / loseta) - Math.floor(vista.y0 / loseta) + 1);
