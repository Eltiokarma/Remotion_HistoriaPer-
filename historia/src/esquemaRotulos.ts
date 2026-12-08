import { z } from 'zod';

/**
 * Rótulos de una escena (CLAUDE.md §5, pedido de Gerson del 2026-11-29): cada dato clave que dice la voz
 * se escribe corto en pantalla cuando se dice. Van en `props.rotulos` de cualquier escena del catálogo y
 * los dibuja la capa común `Rotulos` (templates/VideoLargo), encima del componente: así una escena gana
 * sus datos sin tocar su dibujo. Los tiempos son segundos de la escena, anclados a la palabra de la voz.
 *
 * Formas de la casa: `ficha` (a máquina, con su cuadrito rojo: persona, cargo, lugar, fecha), `tira`
 * (tira de cartón: cifra o concepto), `cita` (textual, con su página), `pie` (fuente, en mono chico) y
 * `tiza` (sobre la pizarra). Este archivo no importa React: lo usan también los scripts.
 */
export const esquemaRotulo = z.object({
  /** Segundo de la escena en que entra. */
  en: z.number().min(0),
  /** Segundo en que se va (sin esto, se queda hasta el final de la escena). */
  hasta: z.number().min(0).optional(),
  forma: z.enum(['ficha', 'tira', 'cita', 'pie', 'tiza']),
  /** Una línea o hasta tres (una ficha de dos líneas es la misma ficha con un renglón más). */
  texto: z.union([z.string().min(1), z.array(z.string().min(1)).min(1).max(3)]),
  /** (cita) La fuente con su página, en mono chico debajo. */
  pie: z.string().optional(),
  /** Lugar en el cuadro de 1920 × 1080: el borde que dice `alinea` y el borde de arriba. */
  x: z.number(),
  y: z.number(),
  /** Si está, el rótulo se ancla por abajo: su borde inferior (con la caja) queda en esta y y crece hacia arriba. Así la
   *  franja baja no pasa de la zona de texto (y ≤ 984; COMPOSICION_PANTALLA) aunque cambie el número de renglones o el
   *  tamaño (auditoría del Prólogo, 2026-12-08). */
  abajo: z.number().optional(),
  alinea: z.enum(['izquierda', 'centro', 'derecha']).default('izquierda'),
  /** Ancho máximo (en la cita, donde se parte la línea). */
  ancho: z.number().positive().optional(),
  /** `clara` sobre fondo oscuro; `oscura` sobre papel. */
  tinta: z.enum(['clara', 'oscura']).default('clara'),
  /** Caja negra al 50 % detrás, cuando el rótulo cae sobre una imagen. */
  caja: z.boolean().default(false),
  /** Segundo en que el corrector lo tacha (rojo de corrector). */
  tachar: z.number().min(0).optional(),
  /** (ficha) Renglones que ya estaban escritos y vuelven sin teclearse (la ficha que regresa). */
  ya_escritas: z.number().int().min(0).default(0),
  /** Tamaño de la letra (cada forma tiene el suyo). */
  size: z.number().positive().optional(),
  /** Plano del storyboard al que pertenece (para la auditoría). */
  plano: z.string().optional(),
});

export const esquemaRotulos = z.array(esquemaRotulo).max(40);

export type Rotulo = z.infer<typeof esquemaRotulo>;

/** Los renglones de un rótulo. */
export const lineasDe = (r: Pick<Rotulo, 'texto'>): string[] => (Array.isArray(r.texto) ? r.texto : [r.texto]);
