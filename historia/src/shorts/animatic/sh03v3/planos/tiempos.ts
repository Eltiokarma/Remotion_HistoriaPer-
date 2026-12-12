/**
 * sh03 · bloques 1 y 2 (0–30 s), versión v3e: MONTAJE DE PLANOS (decisión de Karma sobre la v3d: «planos cercanos con cortes»).
 * Guion de planos: `videos/shorts/ep1/sh03/v3/b1b2_v3e_planos.md`. Todo en CUADROS (30 fps), anclado a la palabra de
 * `v3/voz/palabras.json` (cuadro = round(s × 30)). Lo de 900 en adelante sigue en `beats.ts` y no se toca.
 */
const c = (s: number) => Math.round(s * 30);

/** Los planos: [desde, hasta) en cuadros. El corte duro está en `desde`. */
export const PLANOS = {
  /** el mapa del virreinato (se queda de la v3d) */
  P0: [0, 72],
  /** el anillo de Lima se abre sobre el comerciante (iris 72–110) · «Un comerciante paga» */
  P1: [72, 134],
  /** EL PRECIO: detalle del asiento, la bolsa y la etiqueta */
  P2: [134, 188],
  /** «por ser virrey» · «Pagar por ese cargo»: el sitial entero */
  P3: [188, 264],
  /** «tenía su lógica»: el comerciante con la bolsa vacía */
  P4: [264, 316],
  /** «esperaba recuperar esa plata, y más»: la cara y la mano abierta */
  P5: [316, 391],
  /** «cobrándoles a los funcionarios de abajo» + pausa: tríptico vertical */
  P6: [391, 490],
  /** «Arriba, en Lima»: plano general */
  P7: [490, 544],
  /** «el virrey gobernaba en nombre del rey de España» */
  P8: [544, 628],
  /** «Era un cargo que se podía conseguir de más de una forma»: las fichas */
  P9: [628, 714],
  /** la pausa (23,80–25,42): las dos fichas de cerca, para leerlas (Karma: P9 duraba 4,5 s y quedaba quieto 2,1 s) */
  P9b: [714, 763],
  /** «Debajo, en cada provincia»: plano general vertical */
  P10: [763, 845],
  /** «mandaba un corregidor. Era la autoridad» (b3b4: se alarga hasta «del», 30,22, para no cortar dentro de «autoridad») */
  P11: [845, 907],
} as const satisfies Record<string, readonly [number, number]>;
export type IdPlano = keyof typeof PLANOS;
/** fin de los planos de 1–2 (desde aquí, `PlanosB3B4`) */
export const FIN_B2 = 907;
/** fin de los planos de 3–4 (desde aquí, `PlanosB5B6`) */
export const FIN_B4 = 1800;
/** fin del montaje de planos: desde aquí, el mundo de la v3d sin cambios (v3e·b5b6: de 1800 a 2700) */
export const FIN_PLANOS = 2700;

export const planoEn = (f: number): IdPlano => {
  for (const [id, [a, b]] of Object.entries(PLANOS) as [IdPlano, readonly [number, number]][]) if (f >= a && f < b) return id;
  return 'P11';
};

/** Beats (cuadros absolutos). Cada uno con su palabra. */
export const BE = {
  /* P1 · iris y comerciante */
  iris: 72, irisDura: 38,
  /** «Un» 3,20: el comerciante entra con la aguada */
  comerciante: c(3.2),
  /** «comerciante» 3,32: su rótulo */
  comercianteRotulo: c(3.32),
  /** «paga» 3,96: la bolsa sube a la palma (pesado 14 c; el corte a P2 cae en la acción) */
  paga: c(3.96) - 2,
  /* P2 · el precio */
  /** la mano entra con la bolsa llena (sigue el gesto de P1) */
  manoEntra: 134, manoDura: 16,
  /** «250» 4,50: la etiqueta cae (tenso 9 c) y golpea en c 150 (5,0 s) */
  etiquetaCae: 141, etiquetaGolpe: 150,
  /** Karma 12-12: «≈ US$ 9 millones*» cuelga de la etiqueta (ligero 8 c) cuando ya se asentó; la nota, 14 c después (no dos rótulos nuevos a la vez) */
  conversion: 158,
  /** la bolsa se vuelca (llena: suena el saco) */
  vuelca: 151, vuelcaDura: 10,
  /** las monedas: salen de la boca con retrasos que se acortan; la primera toca en c 159 */
  monedas: 154,
  /** la bolsa vuelve colgando de la palma, vacía y aplastada */
  vuelve: 170, vuelveDura: 12,
  /* P3 */
  /** «virrey» 6,30: el tapiz se enciende */
  virrey: c(6.3),
  /** «Pagar por ese cargo» 7,30: empuje lento */
  empuje: c(7.3), empujeDura: 44,
  /* P4 */
  /** «lógica» 8,84: «inversión» */
  inversion: c(8.84),
  /* P5 */
  /** «esperaba» 10,60: la otra mano se abre */
  espera: c(10.6),
  /** «recuperar» 11,06: la bolsa punteada baja a la palma */
  recuperar: c(11.06), recuperarDura: 20,
  /** «más» 12,50: crece ×1,8 */
  mas: c(12.5),
  /* P6 */
  /** «cobrándoles» 13,04: los tres fondos */
  cobrandoles: c(13.04),
  /** «funcionarios» 13,82: entran de abajo arriba */
  funcionarios: c(13.82), funcRetrasos: [0, 5, 8],
  /** «abajo» 14,44: levantan la talega; la plata sube */
  abajo: c(14.44), subeRetrasos: [0, 4, 6],
  /* P7 */
  /** «Arriba» 16,34: la plata entra por la puerta y sube al palacio */
  arriba: c(16.34),
  /** «Lima» 17,20 */
  lima: c(17.2),
  /* P8 */
  /** «virrey» 18,10 */
  virrey2: c(18.1),
  /** «rey» 19,68: la corona baja */
  corona: c(19.68),
  /** «España» 19,92 */
  rey: c(19.92),
  /* P9 */
  /** «cargo» 21,24: ficha 1 (Comprado a la Corona) */
  ficha1: c(21.3),
  /** «más» 22,94 (de «más de una forma»): ficha 2 (Premio del rey) */
  ficha2: c(22.94),
  /* P10 */
  /** «Debajo» 25,42: el mando baja */
  debajo: c(25.42), debajoDura: 60,
  /** «provincia» 26,76: los contornos */
  provincia: c(26.76),
  /* P11 */
  /** «corregidor» 28,16 */
  corregidor: c(28.16),
} as const;
