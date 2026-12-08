import { loadFont } from '@remotion/fonts';
import { compartido } from './recursos';

// Fuentes incluidas en public/compartido/fuentes (licencias en .../licencias):
// el render no depende de internet y sale igual en cualquier máquina.
const cargar = (family: string, file: string, weight = '400', style = 'normal') =>
  loadFont({ family, url: compartido(`fuentes/${file}`), weight, style });

cargar('HA Maquina', 'SpecialElite-Regular.ttf');
cargar('HA Titulo', 'PlayfairDisplay-VF.ttf', '400 900');
cargar('HA Titulo', 'PlayfairDisplay-Italic-VF.ttf', '400 900', 'italic');
cargar('HA Mono', 'IBMPlexMono-Regular.ttf', '400');
cargar('HA Mono', 'IBMPlexMono-SemiBold.ttf', '600');
cargar('HA Caligrafia', 'PinyonScript-Regular.ttf');
cargar('HA Imprenta', 'IMFeENsc28P.ttf');
cargar('HA Imprenta Italica', 'IMFeENit28P.ttf');
cargar('HA Libro', 'EBGaramond-VF.ttf', '400 800');
cargar('HA Libro', 'EBGaramond-Italic-VF.ttf', '400 800', 'italic');
cargar('HA Afiche', 'Oswald-VF.ttf', '200 700');

/** Familias tipográficas del canal, por función (no por nombre de fuente). */
export const fuente = {
  /** máquina de escribir: fechas y lugares del presente */
  maquina: '"HA Maquina", monospace',
  /** títulos y números grandes */
  titulo: '"HA Titulo", Georgia, serif',
  /** cifras y datos técnicos */
  mono: '"HA Mono", monospace',
  /** escritura a mano del siglo XIX (libros contables, cartas) */
  caligrafia: '"HA Caligrafia", cursive',
  /** imprenta antigua en versalitas: rótulos, encabezados, etiquetas */
  imprenta: '"HA Imprenta", Georgia, serif',
  /** imprenta antigua en cursiva: nombres de lugares, notas */
  imprentaItalica: '"HA Imprenta Italica", Georgia, serif',
  /** texto de libro (EB Garamond): citas, frases compuestas, portadas */
  libro: '"HA Libro", Georgia, serif',
  /** palo seco condensado (Oswald): afiches, carteles, titulares de época */
  afiche: '"HA Afiche", Impact, sans-serif',
};

/**
 * Interletrado de cada familia, en un solo lugar (bloque 3 de la auditoría tipográfica, 2026-12-08). La misma IM Fell iba
 * a 0 en las cartelas, 0,03 en la ficha, 0,04 en la Mesa y 0,05 en los hitos; la máquina y la mono, de 0,02 a 0,06. El
 * skill tipográfico pide +0,04–0,08 em en mayúsculas breves: las tres familias del expediente escriben en mayúsculas.
 * `etiqueta`: rótulos chicos (≤ 22 px) que nombran un campo, más abiertos para que se lean a ese tamaño.
 * Los mismos números mide `ESPACIADO` en scripts/riel_compone.py: si cambian aquí, cambian allá.
 */
export const espaciado = {
  imprenta: '0.04em',
  maquina: '0.03em',
  mono: '0.03em',
  etiqueta: '0.08em',
} as const;
/**
 * Las frases y citas en caja baja van en EB Garamond, un cuarto más grandes que la letra a la que reemplazan (bloque 4 de la
 * auditoría tipográfica, muestra 24 del laboratorio; decidido el 2026-12-08). En una ventana, el dato (34) pasa a 42 y la nota
 * (26) a 38; en una tira, `tam` ≥ 28 a 42 y 26 a 38. Los mismos números tiene `FRASE` en scripts/riel_compone.py.
 */
export const frase = { dato: 42, nota: 38 } as const;
/** ¿El texto está en caja baja? (una frase o cita del bloque 4; un rótulo va en mayúsculas) */
export const enCajaBaja = (t: string | string[] | undefined): boolean => /\p{Ll}/u.test(Array.isArray(t) ? t.join(' ') : t ?? '');
/** ¿Es una cita? (abre con comillas latinas) */
export const esCita = (t: string | string[] | undefined): boolean => (Array.isArray(t) ? t.join(' ') : t ?? '').trimStart().startsWith('«');
/** El interletrado de una familia por su nombre (las que no están en `espaciado`, como el libro, van a 0). */
export const espaciadoDe = (familia: string): string | undefined => (espaciado as Record<string, string>)[familia];
