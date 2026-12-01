import { SorpresaGato, type FondoSorpresa } from './Gato';

/**
 * El fondo de la sorpresa del gato en toda la serie (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §15): **ocre**. Contrasta con
 * el azul ultramar del gato (casi complementarios) y no compite con el rojo de la culpa ni con los colores de las flechas.
 * La imagen es `gato-sorpresa-ocre.png` (la misma pose con el fondo plano rojo cambiado por el ocre de la paleta).
 *
 * `SorpresaGato` (Gato.tsx) conserva el rojo como valor por defecto para no cambiar las muestras ya hechas; los episodios
 * usan esta, que ya viene en ocre. Rojo, negro o verde quedan como excepción que se pide con `fondo`.
 */
export const FONDO_SORPRESA_SERIE: FondoSorpresa = 'ocre';

export const Sorpresa: React.FC<{ t: number; en: number; dura: number; fondo?: FondoSorpresa }> = ({ fondo = FONDO_SORPRESA_SERIE, ...p }) => (
  <SorpresaGato {...p} fondo={fondo} />
);
