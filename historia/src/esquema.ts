import { zColor } from '@remotion/zod-types';
import { z } from 'zod';

/**
 * Forma de videos/<id>/escenas.json. Si el JSON no calza, el Studio y `npm run validar`
 * dicen exactamente qué campo está mal. Las props de cada escena las valida su componente
 * (ver src/escenas/esquemas.ts).
 */

export const esquemaPaleta = z.object({
  /** tinta / fondo oscuro */
  fondo: zColor(),
  /** papel envejecido */
  papel: zColor(),
  /** dorado viejo: textos y filetes sobre fondo oscuro */
  ocre: zColor(),
  /** rojo de corrector: lo que importa */
  rojo: zColor(),
  /** verde guano / óxido: acentos de época, siempre en poca cantidad */
  verde: zColor().default('#5e6b4e'),
});

const nivel = z.number().min(0).max(1.5);
const ventanaBeats = { desde_beat: z.string().optional(), hasta_beat: z.string().optional() };

/**
 * Una pieza de música de la escena: un archivo de public/videos/<id>/musica/. Suena desde el inicio de la
 * escena; si trae `desde_beat`, el archivo empieza a sonar en ese beat (la música entra ahí).
 */
export const esquemaMusica = z.object({
  archivo: z.string(),
  nivel,
  ...ventanaBeats,
  /**
   * Segundo de la escena en que empieza el archivo (negativo: antes del corte, dentro del corte J). Si no
   * viene, el archivo empieza con el audio de la escena (o en `desde_beat`).
   */
  desde_s: z.number().min(-2).optional(),
  /**
   * Quién hace la mezcla de esta pieza. `motor` (por defecto): el motor la baja bajo la voz (`duck_db`) y la
   * funde en los bordes de la escena. `pista`: el archivo ya trae sus entradas, salidas, fundidos y el ducking
   * por frase (lo calcula el constructor con la voz real, `scripts/musica_spotting.py`); el motor solo la pone
   * en su lugar y respeta el `silencio`. Ep. 1, música v2 (3 de diciembre de 2026).
   */
  mezcla: z.enum(['motor', 'pista']).optional(),
});

export const esquemaAudio = z.object({
  /**
   * Música de la escena: una pieza o varias (por ejemplo, dos tramos separados por una ausencia, para que
   * ningún MP3 pase de 2 MB, CLAUDE.md §1.1·5).
   */
  musica: z.union([esquemaMusica, z.array(esquemaMusica)]).nullable().optional(),
  /**
   * Ambientes de la biblioteca compartida (public/compartido/audio/ambiente/<nombre>.mp3). Todos
   * están normalizados a −30 LUFS: con nivel 1 quedan 14 dB por debajo de la voz.
   */
  ambientes: z.array(z.object({
    nombre: z.string(), nivel, ...ventanaBeats,
    /**
     * Segundos de la rampa al entrar (`desde_beat`) y al salir (`hasta_beat`); por defecto 0,5 (15 cuadros, el corte L). Un
     * ambiente puede repetirse en la escena con otro nivel (los dos suenan alineados: se funden sin costura). Ep. 1, sonido v2.
     */
    rampa_s: z.number().min(0.2).max(5).optional(),
  })).optional(),
  /** Silencio deliberado: música y ambiente se callan entre dos beats. */
  silencio: z.object({ desde_beat: z.string(), hasta_beat: z.string() }).optional(),
  /** Cuánto baja la música cuando habla la voz (dB negativos). */
  duck_db: z.number().min(-30).max(0).optional(),
  /**
   * Respiros libres: tramos (segundos de la escena) en que la música de mezcla `motor` puede volver a su nivel entero al
   * callar la voz. Fuera de ellos, en las pausas sube como máximo 5 dB sobre su nivel bajo la voz (Mu2, Gerson, 3-dic;
   * auditoría del Prólogo, 2026-12-08).
   */
  respiros_libres: z.array(z.object({ desde_s: z.number(), hasta_s: z.number() })).optional(),
  /** Cuánto bajan los ambientes cuando habla la voz (por defecto −8 dB). */
  duck_ambiente_db: z.number().min(-30).max(0).optional(),
});

export const esquemaEscena = z.object({
  id: z.string().regex(/^s\d{2}$/, 'el id de escena es "s" + dos dígitos, p. ej. s01'),
  seccion: z.string(),
  /** Qué escena del catálogo (src/escenas) dibuja esta parte. */
  componente: z.string(),
  /** Segundos de narración estimados (sin la cola). Si hay voz, manda la voz (ver direction/timing.ts). */
  duracion_s: z.number().positive(),
  /** Segundos que la escena sigue después de que termina la voz. */
  cola_s: z.number().min(0).optional(),
  intensidad: z.number().int().min(1).max(5),
  cambio: z.string().min(5, 'toda escena necesita un "cambio" (si no cambia nada, sobra)'),
  intencion: z.string().optional(),
  transicion_salida: z.enum(['corte', 'fundido', 'duro']).optional(),
  /** Momentos clave en segundos desde el inicio de la escena, medidos sobre `duracion_s`. */
  beats: z.record(z.string(), z.number().min(0)),
  /** true cuando los beats ya se cuadraron a mano con la voz real (no se escalan). */
  beats_ajustados: z.boolean().optional(),
  /** Datos que recibe el componente: textos, cifras, lugares… */
  props: z.record(z.string(), z.unknown()),
  audio: esquemaAudio.optional(),
  /**
   * Movimientos de cámara de la escena, cada uno con su motivo (CLAUDE.md §4: sin motivo, no
   * hay movimiento). Lo que no está aquí es cámara quieta. Es documentación: lo revisa `validar`.
   */
  camara: z.array(z.object({ beat: z.string(), movimiento: z.string(), motivo: z.string().min(5, 'todo movimiento de cámara necesita su motivo') })).optional(),
  /** Nota para humanos: en qué estado está la música aquí. */
  estado_musica: z.string().optional(),
  /**
   * Segundos de imagen antes de que empiece la voz (la pausa escrita al comienzo de una escena, p. ej.
   * «[PAUSA 2,5s] Próximo episodio…»). La escena dura eso más la voz y la cola; los beats son de la escena.
   */
  voz_retraso_s: z.number().min(0).max(10).optional(),
  /**
   * Respiros de montaje dentro de una toma ya grabada (DIRECCION_EXPEDIENTE §12, Ep. 1 A3): en el segundo `en` de la voz (medido
   * en el MP3, dentro de una pausa que la toma ya tiene) la voz se detiene `dura` segundos y la imagen sigue sola; después
   * retoma donde quedó. No se regraba nada y la toma sigue siendo una sola. La escena dura eso de más; los beats, rótulos y
   * capas van en segundos de la escena (ya corridos). `narracion_tiempos.json` sigue en segundos del MP3.
   */
  voz_respiros: z.array(z.object({ en: z.number().min(0), dura: z.number().positive().max(30) })).optional(),
  /**
   * Una toma de voz que cuenta varias cosas seguidas (una escena del guion, una sola toma): desde
   * `desde_s`, la imagen pasa a otro componente del catálogo, con sus props y sus beats. Los beats de un
   * tramo van en segundos de la escena (anclados a la voz), igual que los de la escena; el componente los
   * recibe contados desde el comienzo del tramo. El corte entre tramos es seco.
   */
  tramos: z.array(z.object({
    desde_s: z.number().positive(),
    componente: z.string(),
    beats: z.record(z.string(), z.number().min(0)),
    props: z.record(z.string(), z.unknown()),
    /** Qué cuenta este tramo (para la escaleta). */
    nota: z.string().optional(),
    /**
     * El tramo retoma un tramo anterior del mismo componente que se interrumpió (Prólogo s07, 2026-12-13: la cuenta vuelve
     * después del prefacio): sus beats pueden caer antes de `desde_s` y el componente los recibe sin recortar a 0, así que lo ya
     * animado aparece terminado en vez de volver a empezar.
     */
    retoma: z.boolean().optional(),
  })).optional(),
});

/**
 * Reglas de oficio del CLAUDE.md que un video puede romper a propósito (§1.2): la excepción se
 * declara con su motivo y `validar` la muestra como decisión, no como error.
 */
export const REGLAS_DE_OFICIO = {
  'duraciones-parejas': 'tres escenas seguidas que duran casi lo mismo',
  'intensidad-plana': 'curva de intensidad plana',
  'pico-temprano': 'el pico de intensidad muy al principio',
  'sin-silencio': 'ningún silencio deliberado',
  'estados-musica': 'la música no pasa por bajo, presente y protagonista (la música es continua desde 2026-12-05)',
  ducking: 'ducking fuera de −20 a −24 dB',
  'largo-silencio': 'silencio fuera de 1,5–3 s',
  paleta: 'un color fuera de la paleta',
  'texto-repite-voz': 'texto en pantalla que dice lo mismo que la voz',
  'pregunta-tardia': 'la pregunta central no se abre en los primeros 15 s',
  ensenar: 'una escena fuera del semáforo para enseñar (escaleta)',
  'camara-con-motivo': 'un movimiento de cámara sin beat ni motivo propio (la deriva lenta del corcho, DIRECCION_EXPEDIENTE §19)',
} as const;
export type ReglaDeOficio = keyof typeof REGLAS_DE_OFICIO;

export const esquemaExcepcion = z.object({
  regla: z.enum(Object.keys(REGLAS_DE_OFICIO) as [ReglaDeOficio, ...ReglaDeOficio[]]),
  /** Escenas donde se rompe (si no se dice, en todo el video). */
  escenas: z.array(z.string()).optional(),
  motivo: z.string().min(10, 'una excepción sin motivo no es una decisión'),
});

export const esquemaVideo = z.object({
  id: z.string().regex(/^\d{3}-[a-z0-9-]+$/, 'el id del video es NNN-nombre, p. ej. 001-reformas'),
  titulo: z.string(),
  formato: z.enum(['largo', 'short']),
  fps: z.number().int().positive(),
  ancho: z.number().int().positive(),
  alto: z.number().int().positive(),
  paleta: esquemaPaleta,
  pregunta_central: z.string().optional(),
  /** Capa de película sobre todo el video. */
  atmosfera: z.object({ grano: z.number().min(0).max(1), vineta: z.number().min(0).max(1) }).optional(),
  /** Reglas de oficio que este video rompe a propósito, cada una con su motivo (CLAUDE.md §1.2). */
  excepciones: z.array(esquemaExcepcion).optional(),
  escenas: z.array(esquemaEscena).min(1),
});

export type Paleta = z.infer<typeof esquemaPaleta>;
export type AudioEscena = z.infer<typeof esquemaAudio>;
export type MusicaEscena = z.infer<typeof esquemaMusica>;

/** Las piezas de música de una escena, siempre como lista (el JSON puede traer una sola o varias). */
export const musicasDe = (audio: AudioEscena | undefined): MusicaEscena[] => {
  const m = audio?.musica;
  if (!m) return [];
  return Array.isArray(m) ? m : [m];
};
export type Escena = z.infer<typeof esquemaEscena>;
export type VideoData = z.infer<typeof esquemaVideo>;

/** Escena ya resuelta: duración final en frames, beats ajustados y qué voz suena. */
export type EscenaResuelta = Escena & {
  frames: number;
  /** Ruta (relativa a public/) de la voz que suena, o null si no hay ninguna. */
  vozSrc: string | null;
  vozProvisional: boolean;
  /** Duración del MP3 de la voz (s), cuando se midió: hace falta para partirla en tramos (`voz_respiros`). */
  vozDuracion?: number;
};

/** Lo que recibe cada escena del catálogo. P = sus props ya validadas. */
export type EscenaProps<P> = {
  escena: EscenaResuelta;
  props: P;
  video: VideoData;
};
