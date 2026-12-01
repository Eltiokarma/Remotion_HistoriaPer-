/**
 * Videos del canal. Cada uno es una carpeta videos/NNN-nombre/ con su escenas.json.
 * `npm run nuevo-video` agrega la línea sola; también se puede agregar a mano.
 */
import v000 from '../videos/000-quiroz/escenas.json';
import v001_el_hombre from '../videos/001-el-hombre/escenas.json';
import v002_saqueo_patriota from '../videos/002-saqueo-patriota/escenas.json';
import v003_la_deuda_defraudada from '../videos/003-la-deuda-defraudada/escenas.json';
import v005_la_plata_y_el_mercurio from '../videos/005-la-plata-y-el-mercurio/escenas.json';
// ↑ nuevos videos aquí (no borres esta marca: la usa scripts/nuevo-video.ts)

export const VIDEOS: unknown[] = [
  v000,
  v001_el_hombre,
  v002_saqueo_patriota,
  v003_la_deuda_defraudada,
  v005_la_plata_y_el_mercurio,
  // ↑ y aquí
];
