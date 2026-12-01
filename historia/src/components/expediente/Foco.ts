import { mix, tramo } from '../../direction/anim';

/**
 * Foco del tablero (DIRECCION_EXPEDIENTE §17.3): solo la relación de la que se habla está encendida. Una flecha que ya
 * no se usa **baja de opacidad** (queda como rastro: el tablero acumula) o **se va**; su rótulo se oculta del todo fuera
 * de la zona encendida, para que los rótulos viejos no se pisen (pendiente 7 del A2).
 *
 * Cada flecha o pieza declara sus ventanas de foco en segundos: `[desde, hasta]`. Fuera de ellas vale `reposo`.
 */
export type Ventana = [desde: number, hasta: number];

export type Reposo = {
  /** Opacidad del trazo cuando no se usa (0 = se va). Por defecto 0,28: se ve que hay una relación, no compite. */
  trazo?: number;
  /** Opacidad del rótulo cuando no se usa. Por defecto 0: oculto. */
  rotulo?: number;
};

/** 0–1: cuánto está encendido en `t` (sube en 0,25 s, baja en 0,6 s: lo que se apaga no llama la atención). */
export const encendido = (t: number, ventanas: Ventana[]): number =>
  ventanas.reduce((m, [a, b]) => Math.max(m, tramo(t, a, 0.25, 'natural') * (1 - tramo(t, b, 0.6, 'natural'))), 0);

/** Las dos opacidades de una flecha (`opacidad` y `opacidadRotulo` de `Flecha`) según sus ventanas de foco. */
export const enFoco = (t: number, ventanas: Ventana[], reposo: Reposo = {}): { opacidad: number; opacidadRotulo: number; k: number } => {
  const k = encendido(t, ventanas);
  return { k, opacidad: mix(reposo.trazo ?? 0.28, 1, k), opacidadRotulo: mix(reposo.rotulo ?? 0, 1, k) };
};
