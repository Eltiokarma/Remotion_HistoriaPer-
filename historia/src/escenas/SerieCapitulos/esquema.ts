import { z } from 'zod';
import type { Ejemplo } from '../ejemplo';

/** Repisa con un libro por capítulo, de grosor proporcional a sus años, y la línea de tiempo. */
export const esquema = z.object({
  capitulos: z.array(z.object({ desde: z.number().int(), hasta: z.number().int(), /** (pizarra) Título, para el índice del final. */ titulo: z.string().optional() })).min(1).max(12),
  /**
   * La pizarra de la serie por tramos (en lugar de la repisa): la pregunta en tiza, la línea con un
   * tramo por botín, sus casillas de cifra vacías, un cuadrito por denunciante y las preguntas de cada
   * episodio; al final, el índice. Los pasos van en beats `pz_…` (ver `beats`).
   */
  pizarra: z.object({
    pregunta: z.array(z.string()).min(1).max(2),
    rango: z.tuple([z.number().int(), z.number().int()]),
    tramos: z.array(z.object({ desde: z.number(), hasta: z.number(), romano: z.string(), nombre: z.string().optional(), anios: z.string(), cuadro: z.string().optional() })).min(1).max(12),
    botin: z.string(),
    denunciantes: z.array(z.number()).max(12).default([]),
    preguntas: z.array(z.string()).max(6).default([]),
    gota: z.boolean().default(false),
  }).optional(),
  /** Imagen de fondo opcional en public/videos/<id>/imagenes/ (con licencia en fuentes.md). */
  fondo_asset: z.string().nullable().optional(),
  etiqueta_hoy: z.string().default('hoy'),
});

export const beats = {
  linea: 'aparecen la repisa y la línea de tiempo',
  capitulos: 'se enciende el primer libro',
  paso: 'segundos entre un libro y el siguiente',
  pregunta: 'la línea roja sigue hasta "hoy"',
  pz_pregunta: '(pizarra) la pregunta se escribe con tiza, al centro',
  pz_sube: '(pizarra) la pregunta sube y se achica: queda arriba',
  pz_linea: '(pizarra) sale la línea, con el largo real de sus años',
  pz_marcas: '(pizarra) las marcas de los tramos caen en cascada',
  pz_botin: '(pizarra) se escribe la palabra junto a la línea',
  pz_tramo_1: '(pizarra) se enciende el primer tramo con su nombre (y su objeto)',
  pz_tramo_2: '(pizarra) el segundo',
  pz_tramo_3: '(pizarra) el tercero',
  pz_tramo_4: '(pizarra) el cuarto',
  pz_resto: '(pizarra) los demás tramos se encienden sin nombre, hasta el final',
  pz_casillas: '(pizarra) las casillas de cifra vacías, una por tramo leído',
  pz_denuncia: '(pizarra) los cuadritos de los denunciantes, de izquierda a derecha',
  pz_columna: '(pizarra) la línea se corre a la izquierda: lugar para las preguntas',
  pz_q1: '(pizarra) primera pregunta', pz_q2: '(pizarra) segunda', pz_q3: '(pizarra) tercera', pz_q4: '(pizarra) cuarta', pz_q5: '(pizarra) quinta, subrayada en rojo',
  pz_apaga: '(pizarra) la pizarra se atenúa (para la ficha que vuelve)',
  pz_indice: '(pizarra) la pizarra se va y entra el índice de la serie',
};

/** Como se usó en la primera versión de 000-quiroz (6 escenas). */
export const ejemplo: Ejemplo<typeof esquema> = {
  duracion_s: 20,
  beats: { linea: 0, capitulos: 2.8, paso: 0.72, pregunta: 14 },
  props: {
    capitulos: [
      { desde: 1750, hasta: 1820 }, { desde: 1821, hasta: 1859 }, { desde: 1860, hasta: 1883 },
      { desde: 1884, hasta: 1930 }, { desde: 1931, hasta: 1962 }, { desde: 1963, hasta: 1989 },
      { desde: 1990, hasta: 2000 },
    ],
    etiqueta_hoy: 'hoy',
  },
};
